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
    # TODO: round after round, only what can start
    return {}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        desk = Desk(set(case["fails"]), case["hands"])
        said = run_plan(case["parts"], desk, case["hands"])
        print(json.dumps({"rounds": desk.rounds, "parts": said}, sort_keys=True))


main()
