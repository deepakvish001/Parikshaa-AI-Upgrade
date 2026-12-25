import sys
from math import gcd

LIMIT = 8 * 10**18


def flip_second(x, periods):
    weight = {}
    periods = set(periods)
    for p in periods:
        extra = [(p, 1)]
        for value, w in weight.items():
            both = value // gcd(value, p) * p
            if both <= LIMIT:
                extra.append((both, -2 * w))
        for value, w in extra:
            weight[value] = weight.get(value, 0) + w  # viz: bell
    terms = [(value, w) for value, w in weight.items() if w]

    def changes(t):
        return sum(w * (t // value) for value, w in terms)

    if changes(LIMIT) < x:
        return -1
    low, high = 0, LIMIT
    while high - low > 1:
        mid = (low + high) // 2
        if changes(mid) >= x:
            high = mid
        else:
            low = mid
    return high


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(flip_second(data[1], data[2:]))


main()
