import sys


def longest_same(s, queries):
    # s: the digits. queries: pairs (a, b), positions start at 1. Return the list of answers.
    n = len(s)
    mod = (1 << 61) - 1
    base = random.randrange(1000, mod - 1)
    pref = [0] * n
    power = [1] * n
    for i in range(n - 1):
        step = (int(s[i + 1]) - int(s[i])) % 10
        pref[i + 1] = (pref[i] * base + step + 1) % mod
        power[i + 1] = power[i] * base % mod
    out = []
    for a, b in queries:
        a, b = a - 1, b - 1
        lo, hi = 0, n - 1 - max(a, b)  # viz: ask
        while lo < hi:
            mid = (lo + hi + 1) // 2
            if (pref[a + mid] - pref[b + mid] - (pref[a] - pref[b]) * power[mid]) % mod == 0:
                lo = mid
            else:
                hi = mid - 1
        out.append(lo + 1)
    return out


def main():
    data = sys.stdin.read().split()
    q = int(data[1])
    s = data[2]
    queries = [(int(data[3 + 2 * i]), int(data[4 + 2 * i])) for i in range(q)]
    print("\n".join(map(str, longest_same(s, queries))))


import random

main()
