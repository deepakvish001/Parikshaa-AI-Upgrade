import json
from collections import Counter


def carry_numbers(old, groups, next_number):
    # TODO: find the heir of every old number, then number the groups
    return {"numbers": [], "moved": [], "next_number": next_number}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        got = carry_numbers(case["old"], case["groups"], case["next_number"])
        print(json.dumps({"numbers": got["numbers"], "moved": sorted(got["moved"]), "next_number": got["next_number"]}, sort_keys=True))


main()
