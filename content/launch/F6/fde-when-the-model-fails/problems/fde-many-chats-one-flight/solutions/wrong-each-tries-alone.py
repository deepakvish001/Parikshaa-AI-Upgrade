import sys
import json


class App:
    """The chat's side: it numbers the calls and writes down what is done."""

    def __init__(self):
        self.at, self.count, self.log = 0, 0, []

    def now(self):
        return self.at

    def start(self, key):
        self.count += 1
        if self.count > 5000:
            sys.exit("more than 5000 calls started")
        self.log.append([self.at, "start", self.count, key])
        return self.count

    def cancel(self, call):
        self.log.append([self.at, "cancel", call])

    def send(self, who, text):
        self.log.append([self.at, "send", who, text])


class Together:
    def __init__(self, app, tries, old):
        self.app, self.tries, self.old = app, tries, old
        self.running = {}  # call number -> its key, its start, calls so far, who waits

    def ask(self, who, key):
        mine = [c for c in self.running.values() if c["key"] == key]
        if any(who in c["who"] for c in mine):
            return
        if mine and self.app.now() - mine[-1]["at"] <= self.old:
            mine[-1]["who"].append(who)
        else:
            self._start({"key": key, "used": 0, "who": [who]})

    def _start(self, group):
        group["used"] += 1
        group["at"] = self.app.now()
        self.running[self.app.start(group["key"])] = group

    def answer(self, call, text):
        group = self.running.pop(call, None)
        if group:
            for who in group["who"]:
                self.app.send(who, text)

    def fail(self, call):
        group = self.running.pop(call, None)
        if group and group["used"] < self.tries:
            for who in group["who"]:
                self._start({"key": group["key"], "used": group["used"], "who": [who]})
        elif group:
            for who in group["who"]:
                self.app.send(who, None)

    def leave(self, who):
        for call in list(self.running):
            waiting = self.running[call]["who"]
            if who in waiting:
                waiting.remove(who)
                if not waiting:
                    del self.running[call]
                    self.app.cancel(call)


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        app = App()
        desk = Together(app, case["tries"], case["old"])
        for e in case["events"]:
            app.at = e["at"]
            if "ask" in e:
                desk.ask(e["who"], e["ask"])
            elif "leave" in e:
                desk.leave(e["leave"])
            elif e.get("answer", e.get("fail")) <= app.count:
                if "answer" in e:
                    desk.answer(e["answer"], e["text"])
                else:
                    desk.fail(e["fail"])
        print(json.dumps(app.log))


main()
