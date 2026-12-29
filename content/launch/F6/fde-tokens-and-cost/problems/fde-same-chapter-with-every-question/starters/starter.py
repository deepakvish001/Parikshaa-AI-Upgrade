import json
from itertools import permutations


def best_order(parts, calls, ttl, least, price, cached_price):
    # TODO: your code here
    return {"order": parts, "bill": 0, "now": 0}


def main():
    for _ in range(int(input())):
        c = json.loads(input())
        print(json.dumps(best_order(c["parts"], c["calls"], c["ttl"], c["least"], c["price"], c["cached_price"]), sort_keys=True))


main()
