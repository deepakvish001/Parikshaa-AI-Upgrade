import json
from collections import Counter
from fractions import Fraction


def score_by_kind(results, real, least, gap):
    # TODO: count for every kind, then compare and weigh with exact values
    return {}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(score_by_kind(case["results"], case["real"], case["least"], case["gap"]), sort_keys=True))


main()
