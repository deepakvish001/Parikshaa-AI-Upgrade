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
total = 0
for _ in range(t):
    m, n = ints(2, 1, 20000)
    need(m <= 200, "at most 200 models")
    total += m * n
    rows = [line() for _ in range(m)]
    need(all(len(r) == n and not r.strip("0123") for r in rows), "words of n digits from 0 to 3")
    need(all("0" in r or "1" in r for r in rows), "every model has a clean question")
    cell = np.frombuffer("".join(rows).encode(), dtype=np.uint8).reshape(m, n) - 48
    clean = (cell < 2).astype(float)
    good = (cell == 1).astype(float)
    size = clean @ clean.T + 2
    b = good @ (clean - good).T
    d, half = (b - b.T) / size, 1.96 * np.sqrt(b + b.T + 1 - (b - b.T) ** 2 / size) / size
    need(min(np.abs(d - half).min(), np.abs(d + half).min()) >= 0.000001, "no end of a lead's interval is too close to 0")
need(total <= 800000, "the sum of m times n is at most 800000")

need(AT == len(DATA), "extra lines at the end")
