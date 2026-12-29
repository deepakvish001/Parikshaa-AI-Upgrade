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
        # TODO: what must be known about each running call?

    def ask(self, who, key):
        # TODO: join a running call or start one
        pass

    def answer(self, call, text):
        # TODO: everybody who waits for this call gets the text
        pass

    def fail(self, call):
        # TODO: one more call for the whole group, or None for everybody
        pass

    def leave(self, who):
        # TODO: this passenger waits no more; stop calls that nobody waits for
        pass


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
