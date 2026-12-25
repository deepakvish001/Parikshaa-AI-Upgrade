import sys
import random


def agreeing_stretches(a, b):
    # a and b are lists of the same length. Return (count, longest).
    mod = (1 << 61) - 1
    weight = {}
    for star in a + b:
        if star not in weight:
            weight[star] = random.randrange(mod)
    seen = {0: 1}
    first = {0: 0}
    total = count = longest = 0
    for i in range(len(a)):
        total = (total + weight[a[i]] - weight[b[i]]) % mod
        count += seen.get(total, 0)  # viz: night
        seen[total] = seen.get(total, 0) + 1
        longest = max(longest, i + 1 - first.setdefault(total, i + 1))
    return count, longest


def main():
    data = list(map(int, sys.stdin.read().split()))
    n = data[0]
    print(*agreeing_stretches(data[1:n + 1], data[n + 1:2 * n + 1]))


main()
