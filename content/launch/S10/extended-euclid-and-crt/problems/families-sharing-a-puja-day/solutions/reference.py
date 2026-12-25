import sys


def clashing_pairs(n, period, start):
    # Return the number of pairs that share at least one day.
    count = {}
    for p, s in zip(period, start):
        if p not in count:
            count[p] = [0] * p
        count[p][s] += 1
    used = sorted(count)
    total = 0
    by = {}
    for p in used:
        total += sum(c * (c - 1) // 2 for c in count[p])  # viz: same
        for g in range(1, p + 1):
            if p % g == 0:
                by[p, g] = [sum(count[p][r::g]) for r in range(g)]
    for i, p in enumerate(used):
        for q in used[i + 1:]:
            g = math.gcd(p, q)
            total += sum(x * y for x, y in zip(by[p, g], by[q, g]))  # viz: cross
    return total


def main():
    data = sys.stdin.read().split()
    n = int(data[0])
    period = [int(x) for x in data[1::2]]
    start = [int(x) for x in data[2::2]]
    answer = clashing_pairs(n, period, start)  # viz: done
    print(answer)


import math

main()
