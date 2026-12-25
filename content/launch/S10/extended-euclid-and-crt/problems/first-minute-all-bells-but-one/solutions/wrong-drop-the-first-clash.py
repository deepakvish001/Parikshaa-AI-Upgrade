import sys
from math import gcd


def join(a, b):
    # a, b are (remainder, period) or None when impossible.
    if a is None or b is None:
        return None
    (x, m), (y, q) = a, b
    g = gcd(m, q)
    if (y - x) % g:
        return None
    step = q // g
    t = (y - x) // g * pow(m // g, -1, step) % step
    return x + m * t, m * step


def first_minute(p, r):
    # bell i rings at x when x % p[i] == r[i]. Return the first x with at least n - 1 ringing bells, or -1.
    n = len(p)
    after = [(0, 1)] * (n + 1)
    for i in range(n - 1, -1, -1):
        after[i] = join(after[i + 1], (r[i], p[i]))
    kept, dropped = (0, 1), 0
    for i in range(n):
        joined = join(kept, (r[i], p[i]))
        if joined is None:
            dropped += 1
        else:
            kept = joined
    if after[0] is None:
        return kept[0] if dropped == 1 else -1
    before = (0, 1)
    best = -1
    for i in range(n):
        both = join(before, after[i + 1])  # viz: drop
        if both is not None and (best < 0 or both[0] < best):
            best = both[0]
        before = join(before, (r[i], p[i]))  # viz: grow
    return best


def main():
    data = sys.stdin.read().split()
    p = [int(x) for x in data[1::2]]
    r = [int(x) for x in data[2::2]]
    print(first_minute(p, r))


main()
