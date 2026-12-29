import sys
import json


class Desk:
    """The booking desk: runs the parts it is given and knows which of them fail."""

    def __init__(self, fails, hands):
        self.fails, self.hands, self.rounds = fails, hands, []

    def run(self, names):
        if len(names) > self.hands:
            sys.exit("more parts in one round than hands")
        if len(self.rounds) >= 200:
            sys.exit("more than 200 rounds: does your loop end?")
        self.rounds.append(list(names))
        return {name: name not in self.fails for name in names}


def run_plan(parts, desk, hands):
    state, needs = {}, {p["name"]: p["needs"] for p in parts}
    while True:
        changed = True
        while changed:
            changed = False
            for p in parts:
                if p["name"] not in state and any(state.get(x) in ("failed", "blocked") for x in p["needs"]):
                    state[p["name"]] = "blocked"
                    changed = True
        ready = [
            p["name"] for p in parts
            if p["name"] not in state
            and all(state.get(x) == "done" for x in p["needs"])
            and all(x in state for x in p["after"])
        ][:hands]
        if not ready:
            break
        for name, good in desk.run(ready).items():
            state[name] = "done" if good else "failed"

    def because(name):
        seen, todo = set(), [name]
        while todo:
            for x in needs[todo.pop()]:
                if x in state and x not in seen:
                    seen.add(x)
                    todo.append(x)
        return sorted({x for x in needs[name] if state.get(x) in ("failed", "blocked")})

    out = {}
    for p in parts:
        name = p["name"]
        out[name] = {"is": state.get(name, "stuck")}
        if out[name]["is"] == "blocked":
            out[name]["because"] = because(name)
    return out


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        desk = Desk(set(case["fails"]), case["hands"])
        said = run_plan(case["parts"], desk, case["hands"])
        print(json.dumps({"rounds": desk.rounds, "parts": said}, sort_keys=True))


main()
