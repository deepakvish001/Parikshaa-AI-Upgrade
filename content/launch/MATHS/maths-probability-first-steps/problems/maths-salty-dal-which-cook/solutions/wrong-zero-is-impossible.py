import sys
from math import gcd


def who_cooked(w, p, queries):
    # queries holds (l, r, j, s), cooks numbered from 1. Return a list of (a, b), or None for an impossible taste.
    salty = [0]
    fine = [0]
    for weight, percent in zip(w, p):
        salty.append(salty[-1] + weight * percent)
        fine.append(fine[-1] + weight * (100 - percent))
    out = []
    for l, r, j, s in queries:
        pre = salty if s == 1 else fine
        total = pre[r] - pre[l - 1]  # viz: ask
        if total == 0:
            out.append(None)
            continue
        own = pre[j] - pre[j - 1]
        if own == 0:
            out.append(None)
            continue
        g = gcd(own, total)
        out.append((own // g, total // g))
    return out


def main():
    data = sys.stdin.read().split()
    n, q = int(data[0]), int(data[1])
    w = [int(x) for x in data[2:2 + n]]
    p = [int(x) for x in data[2 + n:2 + 2 * n]]
    rest = [int(x) for x in data[2 + 2 * n:]]
    queries = [rest[4 * i:4 * i + 4] for i in range(q)]
    for answer in who_cooked(w, p, queries):
        if answer is None:
            print(-1)
        else:
            print(*answer)


main()
