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
    answers, held = [], False
    for call in calls:
        if kinds.get(call["tool"]) != "read" and not call["tool"].startswith(("get_", "list_", "find_")):
            word = None if held else desk.ask(call)
            if word is None:
                held = True
                answers.append({"status": "waiting"})
                continue
            if word != "yes":
                answers.append({"status": "refused"})
                continue
        answers.append({"status": "done", "result": desk.run(call)})
    return answers


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        desk = Desk(case)
        calls = [{"id": c["id"], "tool": c["tool"], "args": c["args"]} for c in case["calls"]]
        answers = run_turn(calls, case["kinds"], desk)
        print(json.dumps({"answers": answers, "asked": desk.asked, "ran": desk.ran}, sort_keys=True))


main()
