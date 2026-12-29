import sys
import json


class Desk:
    """The store, the van company and the lift office. Each undo answers from its own list."""

    def __init__(self, done):
        self.says = {(s["undo"], s["ref"]): list(s["says"]) for s in done if s["undo"]}
        self.calls = []

    def undo(self, tool, ref):
        self.calls.append(ref)
        if len(self.calls) > 2000:
            sys.exit("more than 2000 calls: does your loop end?")
        if (tool, ref) not in self.says:
            sys.exit(f"the desk does not know {tool} for {ref}")
        words = self.says[(tool, ref)]
        return words.pop(0) if len(words) > 1 else words[0]

    def wait(self):
        self.calls.append("wait")
        if len(self.calls) > 2000:
            sys.exit("more than 2000 calls: does your loop end?")


def take_back(desk, done):
    standing = {s["name"]: s for s in done}
    given_up = {s["name"]: "no undo" for s in done if s["undo"] is None}
    busy, undone = {}, []
    again = True
    while again:
        again = False
        for s in reversed(done):
            name = s["name"]
            if name not in standing or name in given_up:
                continue
            if any(name in other["on"] for other in standing.values()):
                continue
            word = desk.undo(s["undo"], s["ref"])
            while word == "busy" and busy.get(name, 0) < 2:
                busy[name] = busy.get(name, 0) + 1
                word = desk.undo(s["undo"], s["ref"])
            if word in ("ok", "gone"):
                del standing[name]
                undone.append(name)
            elif word == "no":
                given_up[name] = "no"
            else:
                busy[name] = busy.get(name, 0) + 1
                if busy[name] == 3:
                    given_up[name] = "busy"
                else:
                    again = True
        if again:
            desk.wait()
    stuck = [[s["name"], given_up[s["name"]]] for s in done if s["name"] in given_up]
    kept = [n for n in standing if n not in given_up]
    return {"undone": undone, "stuck": stuck, "kept": kept}


def main():
    for _ in range(int(input())):
        done = json.loads(input())
        desk = Desk(done)
        result = take_back(desk, [{k: v for k, v in s.items() if k != "says"} for s in done])
        print(json.dumps({"result": result, "calls": desk.calls}, sort_keys=True))


main()
