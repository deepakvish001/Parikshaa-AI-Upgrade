import json


class Desk:
    """The suppliers, the model and the clock."""

    def __init__(self, case):
        self.steps = {s["name"]: s for s in case["steps"]}
        self.clock, self.did, self.closed = case["start"], [], []

    def do(self, step):
        real = self.steps[step["name"]]
        self.did.append(step["name"])
        self.clock += real["seconds"]
        return {"paise": real["paise"]}

    def now(self):
        return self.clock

    def close(self):
        self.closed.append(self.clock)


def run_steps(steps, desk, budget, deadline, closing):
    money = budget - closing["most_paise"]
    time = deadline - closing["most_seconds"]
    spent, left_out = 0, []
    for step in steps:
        why = []
        if spent + step["most_paise"] > money:
            why.append("money")
        if desk.now() + step["most_seconds"] > time:
            why.append("time")
        if why:
            left_out.append({"name": step["name"], "for": why})
            continue
        paise = desk.do(step)["paise"]
        spent += step["most_paise"] if paise is None else paise
    desk.close()
    return {"spent": spent, "left_out": left_out}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        desk = Desk(case)
        seen = [{k: s[k] for k in ("name", "most_paise", "most_seconds")} for s in case["steps"]]
        returned = run_steps(seen, desk, case["budget"], case["deadline"], case["closing"])
        print(json.dumps({"did": desk.did, "closed": desk.closed, "returned": returned}, sort_keys=True))


main()
