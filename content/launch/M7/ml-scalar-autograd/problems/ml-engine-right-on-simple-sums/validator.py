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
    n = ints(1, 1, 5000)[0]
    total += n
    val, reach = [], []
    for k in range(n):
        row = line().split()
        need(row[0] in ("leaf", "add", "mul", "tanh"), "an unknown operation")
        need(len(row) == (3 if row[0] in ("add", "mul") else 2), "a tape line has the wrong number of parts")
        if row[0] == "leaf":
            v, g = float(row[1]), 1.0
            need(abs(v) <= 1000, "a leaf is at most 1000 in size")
        else:
            i, j = int(row[1]), int(row[-1])
            need(0 <= i < k and 0 <= j < k, "an operation uses an earlier line")
            if row[0] == "tanh":
                v = math.tanh(val[i])
                g = 1 + (1 - v * v) * reach[i]
            elif row[0] == "add":
                v, g = val[i] + val[j], 1 + reach[i] + reach[j]
            else:
                v, g = val[i] * val[j], 1 + abs(val[j]) * reach[i] + abs(val[i]) * reach[j]
        need(abs(v) <= 1e6 and g <= 1e6 + 1, "a value or a slope is too large")
        val.append(v)
        reach.append(g)
need(total <= 20000, "the sum of n is at most 20000")

need(AT == len(DATA), "extra lines at the end")
