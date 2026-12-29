import json
from itertools import permutations


def bill(order, price, sample):
    total = 0
    for stops in sample:
        for name in order:
            total += price[name]
            if name in stops:
                break
    return total


for _ in range(int(input())):
    c = json.loads(input())
    price = {x["name"]: x["paise"] for x in c["checks"]}
    after = {x["name"]: x["after"] for x in c["checks"]}
    best = None
    for order in permutations(sorted(price)):
        if any(after[n] and after[n] not in order[:k] for k, n in enumerate(order)):
            continue
        cost = bill(order, price, c["sample"])
        if best is None or cost < best[0]:
            best = (cost, order)
    print(json.dumps({"order": list(best[1]), "paise": best[0]}, sort_keys=True))
