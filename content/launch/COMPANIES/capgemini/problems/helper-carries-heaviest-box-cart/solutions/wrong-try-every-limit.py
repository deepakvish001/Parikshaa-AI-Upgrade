import sys


def min_cart_limit(w, k, h):
    limit = max((x for x in w if x > h), default=0)
    while True:
        trips, total, top = 1, 0, 0
        for x in w:
            total += x
            if top < x <= h:
                top = x
            if total - top > limit:
                trips += 1
                total = x
                top = x if x <= h else 0
        if trips <= k:
            return limit
        limit += 1


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, h = data[0], data[1], data[2]
    print(min_cart_limit(data[3:], k, h))


main()
