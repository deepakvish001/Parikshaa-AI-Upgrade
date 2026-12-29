import json
from fractions import Fraction


def note_score(rubric, marks, faults):
    # TODO: follow the six steps in their order
    return {"score": None, "unmarked": []}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps([note_score(case["rubric"], n["marks"], n["faults"]) for n in case["notes"]], sort_keys=True))


main()
