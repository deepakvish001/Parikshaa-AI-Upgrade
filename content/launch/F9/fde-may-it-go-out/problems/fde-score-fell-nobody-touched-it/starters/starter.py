import json
from fractions import Fraction


def why_it_fell(last, now, alarm):
    # TODO: tell a changed mix from a changed sorter
    return {"last": 0, "now": 0, "same_mix": 0, "new_kinds": [], "verdict": "steady"}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(why_it_fell(case["last"], case["now"], case["alarm"]), sort_keys=True))


main()
