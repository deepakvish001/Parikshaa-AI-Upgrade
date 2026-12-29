import json
from fractions import Fraction


def judge_report(notes, margin, least):
    # TODO: keep the notes that count, compare on the same notes, then decide
    return {}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(judge_report(case["notes"], case["margin"], case["least"]), sort_keys=True))


main()
