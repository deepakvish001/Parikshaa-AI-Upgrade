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
t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 3, "k, z and width")
    k, z, width = int(row[0]), float(row[1]), float(row[2])
    need(1 <= k <= 40000 and 0.5 <= z <= 4 and 0.01 <= width <= 0.9, "k, z or width out of range")
    total += k
    for w, d, l in zip(ints(k, 0, 100000), ints(k, 0, 100000), ints(k, 0, 100000)):
        n = w + d + l
        need(n == 0 or abs(abs(w - l) - z * math.sqrt(n)) > 1e-6, "an end of a range is too close to one half")
        p = (w + d / 2) / n if n else 0.5
        b = 2 * p * (1 - p) - width * width
        want = z * z * (b + math.sqrt(b * b + width * width * (1 - width * width))) / width ** 2
        need(abs(want - round(want)) > 1e-6, "the width is hit too exactly")
need(total <= 40000, "the sum of k is at most 40000")

need(AT == len(DATA), "extra lines at the end")
