import json


class Desk:
    """The tools and the owner: both answer from the case."""

    def __init__(self, case):
        self.gives = {c["id"]: c["gives"] for c in case["calls"]}
        self.owner, self.asked, self.ran = case["owner"], [], []

    def run(self, call):
        self.ran.append(call["id"])
        return self.gives[call["id"]]

    def ask(self, call):
        self.asked.append(call["id"])
        return self.owner.get(call["id"])


def run_turn(calls, kinds, desk):
    # TODO: reads run, writes need a yes
    return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        desk = Desk(case)
        calls = [{"id": c["id"], "tool": c["tool"], "args": c["args"]} for c in case["calls"]]
        answers = run_turn(calls, case["kinds"], desk)
        print(json.dumps({"answers": answers, "asked": desk.asked, "ran": desk.ran}, sort_keys=True))


main()
