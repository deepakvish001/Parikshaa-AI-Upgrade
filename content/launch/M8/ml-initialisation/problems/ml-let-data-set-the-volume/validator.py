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


def table(rows, cols):
    M = [[float(v) for v in line().split()] for _ in range(rows)]
    need(all(len(r) == cols and all(-1000 <= v <= 1000 for v in r) for r in M), "a row has a wrong length or a number out of range")
    return np.array(M)


for _ in range(t):
    n, r, layers = ints(3, 1, 8000)
    need(layers <= 12, "at most 12 layers")
    sizes = ints(layers + 1, 1, 80)
    h = table(n, sizes[0])
    table(r, sizes[0])
    total += (n + r) * sizes[0]
    for a, b in zip(sizes, sizes[1:]):
        z = h @ table(a, b)
        total += a * b
        sd = z.std(axis=0)
        need(not ((sd > 1e-9) & (sd < 1e-4)).any(), "a spread is too close to the limit")
        h = np.maximum((z - z.mean(axis=0)) / np.where(sd < 1e-6, 1.0, sd), 0)
need(total <= 120000, "at most 120000 numbers")

need(AT == len(DATA), "extra lines at the end")
