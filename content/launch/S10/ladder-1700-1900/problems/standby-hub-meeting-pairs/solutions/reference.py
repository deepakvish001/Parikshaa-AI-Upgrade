import sys


def meeting_pairs(a, b):
    top = max(a)
    mu = [0] * (top + 1)
    mu[1] = 1
    divisors = [[] for _ in range(top + 1)]
    for g in range(1, top + 1):
        for d in range(2 * g, top + 1, g):
            mu[d] -= mu[g]
        for d in range(g, top + 1, g):
            divisors[d].append(g)
    with_period = [[] for _ in range(top + 1)]
    for period, first in zip(a, b):
        with_period[period].append(first)
    total = 0
    for d in range(1, top + 1):
        group = []
        for m in range(d, top + 1, d):
            group += with_period[m]
        if len(group) < 2:
            continue
        for g in divisors[d]:
            sign = mu[d // g]
            if sign == 0:
                continue
            seen = {}
            pairs = 0
            for first in group:
                r = first % g
                c = seen.get(r, 0)
                pairs += c
                seen[r] = c + 1
            total += sign * pairs  # viz: add
    return total


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(meeting_pairs(data[1::2], data[2::2]))


main()
