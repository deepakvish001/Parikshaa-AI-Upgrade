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
    k, m = ints(2, 0, 10000)
    need(k <= 12 and m >= 1, "k is at most 12 and m at least 1")
    total += m
    steps = []
    for _ in range(k):
        parts = line().split(" ")
        need(len(parts) == 2 and parts[0] in ("add", "scale", "power", "exp", "log", "tanh"), "a machine's name and its number")
        c = float(parts[1])
        need(-1000 <= c <= 1000, "c from -1000 to 1000")
        if parts[0] == "power":
            need(parts[1] in ("0", "1", "2", "3", "4"), "a power is 0 to 4")
        if parts[0] in ("exp", "log", "tanh"):
            need(parts[1] == "0", "c is 0 here")
        steps.append((parts[0], c))
    row = line().split(" ")
    need(len(row) == m and all(-1000 <= float(w) <= 1000 for w in row), "m numbers from -1000 to 1000")
    for w in row:
        z, s = float(w), 1.0
        for name, c in steps:
            if name == "add":
                z = z + c
            elif name == "scale":
                z, s = z * c, s * c
            elif name == "power":
                c = int(c)
                z, s = z ** c, s * (c * z ** (c - 1) if c else 0.0)
            elif name == "exp":
                need(z < 14, "exp gets too large a number")
                z = math.exp(z)
                s = s * z
            elif name == "log":
                need(z >= 0.001, "log gets a number under 0.001")
                z, s = math.log(z), s / z
            else:
                z = math.tanh(z)
                s = s * (1 - z * z)
            need(abs(z) <= 1e6 and abs(s) <= 1e6, "a value or slope is too large")
need(total <= 10000, "the sum of m is at most 10000")

need(AT == len(DATA), "extra lines at the end")
