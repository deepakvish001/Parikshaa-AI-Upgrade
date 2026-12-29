import sys
import json


class Stop(BaseException):
    """The machine stops. Do not catch this."""


class Journal:
    def __init__(self, lines):
        self.kept = [{"step": step, "at": at} for step, at in lines]

    def lines(self):
        return [dict(x) for x in self.kept]

    def add(self, step, at):
        if at not in ("start", "done", "undo", "undone"):
            sys.exit("the journal does not know " + str(at))
        self.kept.append({"step": step, "at": at})


class Desk:
    def __init__(self, standing, stops):
        self.up, self.stops = set(standing), {k: when for k, when in stops}
        self.number, self.calls, self.asked = 0, [], []

    def stands(self, step):
        self.asked.append(step)
        if len(self.asked) > 500:
            sys.exit("more than 500 questions: does your loop end?")
        return step in self.up

    def do(self, step):
        self.arrive("do", step)

    def undo(self, step):
        self.arrive("undo", step)

    def arrive(self, what, step):
        self.number += 1
        if self.number > 500:
            sys.exit("more than 500 calls: does your loop end?")
        when = self.stops.get(self.number)
        if when == "before":
            raise Stop
        self.calls.append([what, step])
        if what == "do":
            self.up.add(step)
        else:
            self.up.discard(step)
        if when == "after":
            raise Stop


def recover(desk, journal, plan):
    last = {x["step"]: x["at"] for x in journal.lines()}
    for step, at in last.items():
        if at in ("start", "undo"):
            last[step] = "done" if desk.stands(step) else "undone"
            journal.add(step, last[step])
    up = [p["step"] for p in plan if last.get(p["step"]) == "done"]
    if len(up) == len(plan) or any(not p["undo"] for p in plan if p["step"] in up):
        for p in plan:
            if p["step"] not in up:
                journal.add(p["step"], "start")
                desk.do(p["step"])
                journal.add(p["step"], "done")
        return "forward"
    for step in reversed(up):
        journal.add(step, "undo")
        desk.undo(step)
        journal.add(step, "undone")
    return "back"


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        desk, journal = Desk(case["standing"], case["stops"]), Journal(case["journal"])
        result = None
        while result is None:
            try:
                result = recover(desk, journal, case["plan"]) or "nothing returned"
            except Stop:
                pass
        print(json.dumps({"result": result, "calls": desk.calls, "asked": desk.asked, "standing": sorted(desk.up)}, sort_keys=True))


main()
