import sys
from math import sqrt


def farthest(h, v, T):
    # Return the largest sideways distance, or -1.
    top = max(v)
    straight = 0.0
    for i, (a, s) in enumerate(zip(h, v)):
        straight += a / s  # viz: zone
    if straight > T:
        return -1
    zones = [(a / s, a * (s / top), 1.0 - (s / top) ** 2) for a, s in zip(h, v)]
    extra = (T - straight) / len(h)
    return sum(sqrt(max(0.0, (s * (a / s + extra)) ** 2 - a * a)) for a, s in zip(h, v))
    low, high = 0.0, 2e10
    for _ in range(100):
        u = (low + high) / 2
        square = u * u
        grow = 1.0 + square
        spent = sum([t * sqrt(grow / (1.0 + c * square)) for t, _, c in zones])
        if spent <= T:
            low = u
        else:
            high = u
        if high - low <= 1e-13 * high:
            break
    square = low * low
    return sum([d * low / sqrt(1.0 + c * square) for _, d, c in zones])  # viz: done


def main():
    data = [int(t) for t in sys.stdin.read().split()]
    n, T = data[0], data[1]
    z = data[2:2 + 2 * n]
    answer = farthest(z[0::2], z[1::2], T)
    print(-1 if answer == -1 else "%.9f" % answer)


main()
