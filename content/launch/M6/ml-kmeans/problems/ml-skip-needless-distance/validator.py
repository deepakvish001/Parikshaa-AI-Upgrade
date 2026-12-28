import sys

DATA = sys.stdin.read().split("\n")
if DATA and DATA[-1] == "":
    DATA.pop()
AT = 0


def need(ok, message):
    if not ok:
        print(f"line {AT}: {message}", file=sys.stderr)
        sys.exit(1)


def line():
    global AT
    need(AT < len(DATA), "a line is missing")
    AT += 1
    text = DATA[AT - 1]
    need(text == text.strip() and "  " not in text, "spaces at an end, or two together")
    return text


def ints(count=None, lo=None, hi=None):
    out = []
    for x in line().split(" "):
        need(x.lstrip("-").isdigit() and str(int(x)) == x, f"{x!r} is not a plain integer")
        out.append(int(x))
    need(count is None or len(out) == count, f"expected {count} numbers, found {len(out)}")
    need(lo is None or min(out) >= lo, f"a number is below {lo}")
    need(hi is None or max(out) <= hi, f"a number is above {hi}")
    return out


import numpy as np


def apart(a, b):
    need(len(a) == 0 or np.abs(a - b).min() >= 1e-7, "two compared numbers are too close")


t = ints(1, 1, 60)[0]
size = 0
for _ in range(t):
    n, k, d, rounds = ints(4, 1, 40000)
    need(2 <= k <= 20 and d <= 5 and rounds <= 20, "k, d and rounds in their limits")
    size += n * d
    need(size <= 80000, "the sum of n times d is at most 80000")
    rows = [[float(v) for v in line().split()] for _ in range(n + k)]
    need(all(len(r) == d and all(-1000 <= v <= 1000 for v in r) for r in rows), "d numbers from -1000 to 1000")
    X, C = np.array(rows[:n]), np.array(rows[n:])

    def scan(P):
        D = np.sqrt(((P[:, None] - C[None]) ** 2).sum(2))
        S = np.sort(D, axis=1)
        apart(S[:, 0], S[:, 1])
        return D.argmin(1), S[:, 0], S[:, 1]

    a, u, l = scan(X)
    for _ in range(rounds):
        N = np.array([X[a == j].mean(0) if (a == j).any() else C[j] for j in range(k)])
        p = np.sqrt(((N - C) ** 2).sum(1))
        C = N
        u = u + p[a]
        l = l - p.max()
        G = np.sqrt(((C[:, None] - C[None]) ** 2).sum(2)) + np.diag([np.inf] * k)
        b = np.maximum(l, G.min(1)[a] / 2)
        apart(u, b)
        q = np.flatnonzero(u > b)
        u[q] = np.sqrt(((X[q] - C[a[q]]) ** 2).sum(1))
        apart(u[q], b[q])
        q = q[u[q] > b[q]]
        if len(q):
            a[q], u[q], l[q] = scan(X[q])

need(AT == len(DATA), "extra lines at the end")
