import json
from itertools import product

RANK = {"senate": 0, "exam office": 1, "college": 2}
FACTS = ["campus", "course", "level"]


def settle(claims, student):
    # TODO: settle each student it could be, then compare
    return {"fees": sorted({c["fee"] for c in claims}), "sources": sorted(c["source"] for c in claims)}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(settle(case["claims"], case["student"]), sort_keys=True))


main()
