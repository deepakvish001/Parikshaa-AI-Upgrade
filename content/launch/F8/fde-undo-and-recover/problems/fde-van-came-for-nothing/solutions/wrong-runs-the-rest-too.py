import sys
import json


class Desk:
    """The rental's systems: each call that is not refused gets a new number."""

    def __init__(self, refuse):
        self.refuse, self.calls = refuse, []

    def call(self, tool, arg):
        self.calls.append([tool, arg])
        if len(self.calls) > 2000:
            sys.exit("more than 2000 calls: does your loop end?")
        for r in self.refuse:
            if r["tool"] == tool and r["arg"] == arg:
                return {"ok": False, "why": r["why"]}
        return {"ok": True, "ref": "K-" + str(len(self.calls))}


def run_steps(desk, steps):
    finished, bad = [], None
    for step in steps:
        answer = desk.call(step["tool"], step["arg"])
        if not answer["ok"]:
            bad = bad or {"done": False, "failed": step["tool"], "why": answer["why"]}
        elif step["undo"] is not None:
            finished.append((step["undo"], answer["ref"]))
    if bad:
        for undo, ref in reversed(finished):
            desk.call(undo, ref)
        return bad
    return {"done": True, "failed": None, "why": None}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        desk = Desk(case["refuse"])
        result = run_steps(desk, case["steps"])
        print(json.dumps({"result": result, "calls": desk.calls}, sort_keys=True))


main()
