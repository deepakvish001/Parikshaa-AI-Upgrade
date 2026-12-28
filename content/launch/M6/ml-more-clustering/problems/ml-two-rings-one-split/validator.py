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
t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 3, "a line n d width")
    n, d, width = int(head[0]), int(head[1]), float(head[2])
    need(2 <= n <= 400 and 1 <= d <= 5 and 0.1 <= width <= 100, "n, d and width in their limits")
    total += n
    X = [[float(v) for v in line().split()] for _ in range(n)]
    need(all(len(r) == d and all(-100 <= v <= 100 for v in r) for r in X), "d numbers from -100 to 100")
    X = np.array(X)
    w = np.exp(-((X[:, None] - X[None]) ** 2).sum(2) / (2 * width * width))
    np.fill_diagonal(w, 0)
    s = w.sum(1)
    need(s.min() >= 1e-6, "every total similarity is at least 0.000001")
    r = np.sqrt(s)
    e, V = np.linalg.eigh(np.eye(n) - w / r[:, None] / r)
    v = np.abs(V[:, 1])
    need(e[1] >= 1e-4, "lambda is at least 0.0001")
    need(n < 3 or e[2] - e[1] >= 1e-3, "the third eigenvalue is at least 0.001 above")
    need(v.min() >= 1e-3 * v.max(), "no entry of v is too close to 0")
need(total <= 400, "the sum of n is at most 400")

need(AT == len(DATA), "extra lines at the end")
