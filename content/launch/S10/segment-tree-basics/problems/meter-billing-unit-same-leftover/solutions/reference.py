import sys


def billing_units(reading, events):
    # events: list of (type, a, b). Return the answers of type 2.
    n = len(reading)
    a = reading[:]
    size = max(1, n - 1)
    tree = [0] * (2 * size)
    for k in range(n - 1):
        tree[size + k] = abs(a[k + 1] - a[k])
    for v in range(size - 1, 0, -1):
        tree[v] = gcd(tree[2 * v], tree[2 * v + 1])
    answers = []
    for kind, x, y in events:
        if kind == 1:
            a[x - 1] = y
            for k in (x - 2, x - 1):
                if 0 <= k < n - 1:
                    v = size + k
                    tree[v] = abs(a[k + 1] - a[k])
                    while v > 1:
                        v //= 2
                        tree[v] = gcd(tree[2 * v], tree[2 * v + 1])  # viz: up
            continue
        g, lo, hi = 0, size + x - 1, size + y - 1
        while lo < hi:
            if lo & 1:
                g = gcd(g, tree[lo])
                lo += 1
            if hi & 1:
                hi -= 1
                g = gcd(g, tree[hi])
            lo //= 2
            hi //= 2
        answers.append(g)  # viz: tell
    return answers


def main():
    d = list(map(int, sys.stdin.read().split()))
    n, q = d[0], d[1]
    reading = d[2:2 + n]
    events = [tuple(d[j:j + 3]) for j in range(2 + n, 2 + n + 3 * q, 3)]
    for a in billing_units(reading, events):
        print(a)


from math import gcd

main()
