import sys
from operator import mul

MOD = 998244353


def shortest_rule(s):
    # returns c with s[m] = sum of c[j] * s[m-1-j] for all m >= len(c)
    c, old = [], []
    old_gap, old_at = 1, -1
    turned = s[::-1]
    size = len(s)
    for m in range(size):
        guess = sum(map(mul, c, turned[size - m :]))
        gap = (s[m] - guess) % MOD
        if gap == 0:
            continue
        if old_at < 0:
            c = [0] * (m + 1)
            old_at, old_gap = m, gap
            continue
        f = gap * pow(old_gap, MOD - 2, MOD) % MOD
        fix = [0] * (m - old_at - 1) + [f] + [-f * v % MOD for v in old]
        before = c
        if len(fix) > len(c):
            c = c + [0] * (len(fix) - len(c))
        c = [(u + v) % MOD for u, v in zip(c, fix)] + c[len(fix) :]
        if m - len(before) > old_at - len(old):
            old, old_at, old_gap = before, m, gap
    return c


def expected_seconds(t, a, x, b, y):
    # all lists have index 0 for the desk (with zeros) and 1..n for the stations
    n = len(t) - 1
    to_a, to_b = [0], [0]
    for i in range(1, n + 1):
        inv = pow(x[i] + y[i], MOD - 2, MOD)
        to_a.append(x[i] * inv % MOD)
        to_b.append(y[i] * inv % MOD)
    now = t[:]  # expected seconds at the place after m moves, for every start
    s = []
    for m in range(2 * n):
        s.append(now[1])
        now = [(p * now[i] + q * now[j]) % MOD for p, i, q, j in zip(to_a, a, to_b, b)]  # viz: move
    c = shortest_rule(s)
    # the sum of all s[m] is N(1) / Q(1) with Q = 1 - c[0] z - c[1] z^2 - ...
    left = 1
    parts = []
    for v in c:
        parts.append(left)
        left = (left - v) % MOD
    top = sum(map(mul, s, reversed(parts)))
    return top * pow(left, MOD - 2, MOD) % MOD


def main():
    data = list(map(int, sys.stdin.read().split()))
    print(expected_seconds(*([0] + data[k::5] for k in range(1, 6))))


main()
