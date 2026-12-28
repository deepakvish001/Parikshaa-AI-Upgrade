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
    need(len(row) == 2, "x and k")
    v, k = float(row[0]), int(row[1])
    need(-1000 <= v <= 1000 and 1 <= k <= 1000, "x or k out of range")
    total += k
    local = []
    for _ in range(k):
        name, c = line().split()
        c = float(c)
        need(-1000 <= c <= 1000, "c out of range")
        need(name in ("add", "times", "square", "relu", "sigmoid", "exp"), "unknown step")
        if name == "add":
            v, s = v + c, 1.0
        elif name == "times":
            v, s = v * c, c
        elif name == "square":
            v, s = v * v, 2 * v
        elif name == "relu":
            v, s = max(0.0, v), 1.0 if v > 0 else 0.0
        elif name == "exp":
            need(v < 14, "exp too large")
            v = s = math.exp(v)
        else:
            v = 0.0 if v < -700 else 1 / (1 + math.exp(-v))
            s = v * (1 - v)
        need(abs(v) <= 1000000, "a number on the way is too large")
        local.append(s)
    g = 1.0
    for s in reversed(local):
        g *= s
        need(abs(g) <= 1000000, "a slope is too large")
need(total <= 5000, "the sum of k is at most 5000")

need(AT == len(DATA), "extra lines at the end")
