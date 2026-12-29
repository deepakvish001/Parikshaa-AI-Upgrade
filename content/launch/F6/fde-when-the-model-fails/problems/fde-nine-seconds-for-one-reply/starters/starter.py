import sys
import json


class App:
    """The chat's side: it runs the steps and keeps the clock."""

    def __init__(self, waited, steps):
        self.clock, self.steps, self.ran = waited, {s["name"]: s for s in steps}, []

    def now(self):
        return self.clock

    def run(self, name, ms):
        step = self.steps[name]
        if len(self.ran) > 1000:
            sys.exit("more than 1000 steps: does your loop end?")
        self.ran.append([name, ms])
        self.clock += max(0, min(ms, step["takes"]))
        return step["ok"] and step["takes"] <= ms


def run_chain(app, steps, deadline):
    # TODO: give each step what is really left
    for step in steps:
        app.run(step["name"], step["limit"])
    return "done"


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        app = App(case["waited"], case["steps"])
        plan = [{k: s[k] for k in ("name", "limit", "least", "must")} for s in case["steps"]]
        end = run_chain(app, plan, case["deadline"])
        print(json.dumps({"end": end, "ran": app.ran, "at": app.now()}, sort_keys=True))


main()
