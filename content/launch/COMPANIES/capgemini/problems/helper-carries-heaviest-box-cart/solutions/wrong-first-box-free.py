import sys


def min_cart_limit(w, k, h):
    # w holds the weights in line order, k is the most trips allowed,
    # h is the heaviest box the helper can carry.
    low = max((x for x in w if x > h), default=0)
    high = sum(w)
    while low < high:
        mid = (low + high) // 2
        trips, total, top = 1, 0, 0
        for x in w:
            total += x
            if total == x and x <= h:
                top = x
            if total - top > mid:
                trips += 1
                total = x
                top = x if x <= h else 0
        if trips <= k:
            high = mid  # viz: fits
        else:
            low = mid + 1  # viz: small
    return low


def main():
    data = list(map(int, sys.stdin.read().split()))
    n, k, h = data[0], data[1], data[2]
    print(min_cart_limit(data[3:], k, h))


main()
