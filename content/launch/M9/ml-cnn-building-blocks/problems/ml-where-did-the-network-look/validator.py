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


import math

t = ints(1, 1, 50)[0]
cells_all = weights = made = 0
for _ in range(t):
    K, h, w, M, c, height, width = ints(7, 0, 512)
    need(min(K, h, w, M) >= 1 and c < M, "sizes at least 1 and a class that exists")
    need(h <= height <= 150 and w <= width <= 150, "the finished map is not smaller than the maps")
    cells_all += K * h * w
    weights += M * K
    made += height * width
    maps = [[v for _ in range(h) for v in ints(w, 0, 99)] for _ in range(K)]
    W = [ints(K, -99, 99) for _ in range(M)]
    b = ints(M, -99, 99)
    z = [sum(m) for m in maps]
    s = [b[m] + sum(x * y for x, y in zip(W[m], z)) / (h * w) for m in range(M)]
    live = [m for m in range(M) if m != c and any(z[k] and W[m][k] != W[c][k] for k in range(K))]
    if live:
        best = max(s[m] for m in range(M) if m != c)
        q = {m: math.exp(s[m] - best) for m in live}
        need(max(q.values()) > 1e-6, "map 2 does not hang on rounding")
        a = [sum(q[m] * (W[c][k] - W[m][k]) for m in live) for k in range(K)]
        size = [sum(q[m] * abs(W[c][k] - W[m][k]) for m in live) for k in range(K)]
        v = [sum(a[k] * maps[k][i] for k in range(K)) for i in range(h * w)]
        e = [sum(size[k] * maps[k][i] for k in range(K)) for i in range(h * w)]
        need(max(v) > 1e-6 * max(e) or all(y == 0 or x < -1e-6 * y for x, y in zip(v, e)), "map 2 does not hang on rounding")
need(cells_all <= 40000, "the sum of K * h * w is at most 40000")
need(weights <= 60000, "the sum of M * K is at most 60000")
need(made <= 25000, "the sum of height * width is at most 25000")

need(AT == len(DATA), "extra lines at the end")
