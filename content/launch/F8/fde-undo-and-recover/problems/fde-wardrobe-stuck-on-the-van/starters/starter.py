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
    # TODO: the last first, but nothing on which something still stands
    return {"undone": [], "stuck": [], "kept": [s["name"] for s in done]}


def main():
    for _ in range(int(input())):
        done = json.loads(input())
        desk = Desk(done)
        result = take_back(desk, [{k: v for k, v in s.items() if k != "says"} for s in done])
        print(json.dumps({"result": result, "calls": desk.calls}, sort_keys=True))


main()
