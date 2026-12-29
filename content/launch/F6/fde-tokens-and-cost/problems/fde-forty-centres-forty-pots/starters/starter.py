import json
from datetime import datetime, timedelta


class Budgets:
    def __init__(self, limits, hold):
        self.limits, self.hold = limits, hold


    def start(self, call, centre, at, worst):
        # TODO: your code here
        return True

    def finish(self, call, cost):
        # TODO: your code here
        pass

    def top_up(self, centre, at, amount):
        # TODO: your code here
        pass

    def left(self, centre, at):
        # TODO: your code here
        return 0


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        budgets, out = Budgets(case["limits"], case["hold"]), []
        for name, *rest in case["events"]:
            answer = getattr(budgets, name)(*rest)
            if name in ("start", "left"):
                out.append(answer)
        print(json.dumps(out))


main()
