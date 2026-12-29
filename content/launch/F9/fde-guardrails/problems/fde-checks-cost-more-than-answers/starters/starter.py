import sys
import json
from functools import lru_cache


def best_order(checks, sample):
    # TODO: find the cheapest allowed order
    return [c["name"] for c in checks]


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        order = best_order(c["checks"], c["sample"])
        price = {x["name"]: x["paise"] for x in c["checks"]}
        if sorted(order) != sorted(price):
            sys.exit("the order must hold every check once")
        for x in c["checks"]:
            if x["after"] and order.index(x["after"]) > order.index(x["name"]):
                sys.exit(x["name"] + " stands before " + x["after"])
        paise = 0
        for stops in c["sample"]:
            for name in order:
                paise += price[name]
                if name in stops:
                    break
        print(json.dumps({"order": order, "paise": paise}, sort_keys=True))


main()
