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

t = ints(1, 1, 40)[0]
for _ in range(t):
    row = line().split()
    need(len(row) == 7 and row[6] in ("full", "frozen"), "d k r N alpha lr mode")
    d, k, r, count = map(int, row[:4])
    alpha, lr = float(row[4]), float(row[5])
    need(1 <= min(d, k, r, count) and max(d, k, count) <= 200 and r <= 16, "a size is out of range")
    need(0.5 <= alpha <= 32 and 0.001 <= lr <= 0.1, "alpha or lr is out of range")

    def table(rows, cols):
        got = [line().split() for _ in range(rows)]
        need(all(len(g) == cols for g in got), "%d numbers in a row" % cols)
        got = np.array(got, dtype=float)
        need(np.abs(got).max() <= 20, "numbers from -20 to 20")
        return got

    w0, a, b, m, x, y = table(d, k), table(r, k), table(d, r), table(1, k)[0], table(count, k), table(count, d)
    s = alpha / r
    v = w0 + s * b @ a
    n = np.linalg.norm(v, axis=0)
    need(n.min() >= 0.2, "a column of V is too short")
    g = (x @ (m * v / n).T - y).T @ x / count
    gm = (g * v / n).sum(axis=0)
    h = (g - v / n * gm if row[6] == "full" else g) * m / n
    after = np.linalg.norm(w0 + s * (b - lr * s * h @ a.T) @ (a - lr * s * b.T @ h), axis=0)
    need(after.min() >= 0.2, "a column of V is too short after the step")

need(AT == len(DATA), "extra lines at the end")
