import json
from collections import Counter


def come_back(shops, base, top, limit):
    # TODO: every shop's second, then the busiest one and the refused calls
    return {"back": {s["shop"]: s["failed_at"] + base for s in shops}, "busiest": [0, 0], "refused": 0}


def main():
    for _ in range(int(input())):
        case = json.loads(input())
        print(json.dumps(come_back(case["shops"], case["base"], case["top"], case["limit"]), sort_keys=True))


main()
