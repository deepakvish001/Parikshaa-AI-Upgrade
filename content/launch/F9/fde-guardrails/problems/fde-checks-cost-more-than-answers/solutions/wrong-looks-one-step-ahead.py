import sys
import json
from functools import lru_cache


def best_order(checks, sample):
    checks = sorted(checks, key=lambda c: c["name"])
    bit = {c["name"]: 1 << i for i, c in enumerate(checks)}
    stops = [sum(bit[name] for name in set(m)) for m in sample]

    @lru_cache(None)
    def finish(done):
        if done == (1 << len(checks)) - 1:
            return 0, ()
        left = sum(1 for s in stops if not s & done)
        ways = []
        for c in checks:
            if done & bit[c["name"]] or (c["after"] and not done & bit[c["after"]]):
                continue
            cost, rest = finish(done | bit[c["name"]])
            ways.append((left * c["paise"] + cost, (c["name"],) + rest))
        fresh = {c["name"]: c["paise"] / (sum(1 for s in stops if s & bit[c["name"]] and not s & done) + 0.001) for c in checks}
        return min(ways, key=lambda w: (fresh[w[1][0]], w[1][0]))

    return list(finish(0)[1])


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
