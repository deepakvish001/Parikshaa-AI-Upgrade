import json
from itertools import permutations


def bill_of(order, calls, ttl, least, price, cached_price):
    last, bill = {}, 0
    for call in calls:
        row, size, cached = (), 0, 0
        total = call["question"]
        for name in order:
            version, tokens = call["parts"][name]
            row += (version,)
            size += tokens
            total += tokens
            if row in last and call["at"] - last[row] <= ttl:
                cached = size
            last[row] = call["at"]
        if cached < least:
            cached = 0
        bill += cached * cached_price + (total - cached) * price
    return bill


def best_order(parts, calls, ttl, least, price, cached_price):
    now = bill_of(parts, calls, ttl, least, price, cached_price)
    best, order = now, list(parts)
    steady = sorted(parts, key=lambda p: len({c["parts"][p][0] for c in calls}))
    for other in [steady]:
        bill = bill_of(other, calls, ttl, least, price, cached_price)
        if bill < best:
            best, order = bill, list(other)
    return {"order": order, "bill": best, "now": now}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(best_order(c["parts"], c["calls"], c["ttl"], c["least"], c["price"], c["cached_price"]), sort_keys=True))


main()
