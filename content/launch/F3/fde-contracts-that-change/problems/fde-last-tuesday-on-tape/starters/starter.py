import json


def spoil(value):
    """What the program under test does to an answer after reading it."""
    if isinstance(value, dict):
        for inner in value.values():
            spoil(inner)
        value["seen"] = True
    if isinstance(value, list):
        for inner in value:
            spoil(inner)
        value.append("seen")


class Tape:
    def __init__(self, entries, ignore):
        self.entries, self.ignore = entries, ignore
    def send(self, request):
        # TODO: find the recorded answer
        return {"status": 0, "why": "not on the tape"}
    def unused(self):
        return []


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        tape, answers = Tape(case["tape"], case["ignore"]), []
        for request in case["calls"]:
            answer = tape.send(request)
            answers.append(json.loads(json.dumps(answer)))
            spoil(answer)
        print(json.dumps({"answers": answers, "unused": tape.unused()}, sort_keys=True))


main()
