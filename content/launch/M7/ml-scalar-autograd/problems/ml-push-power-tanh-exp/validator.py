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
    n = ints(1, 1, 2000)[0]
    total += n
    val, reach = [], []
    for k in range(n):
        row = line().split()
        op = row[0]
        need(op in ("leaf", "add", "mul", "pow", "tanh", "exp"), "an unknown operation")
        need(len(row) == (3 if op in ("add", "mul", "pow") else 2), "a tape line has the wrong number of parts")
        if op == "leaf":
            v, g = float(row[1]), 1.0
            need(abs(v) <= 100000, "a leaf is at most 100000 in size")
        else:
            i = int(row[1])
            need(0 <= i < k, "an operation uses an earlier line")
            x, g = val[i], reach[i]
            if op in ("add", "mul"):
                j = int(row[2])
                need(0 <= j < k, "an operation uses an earlier line")
                y, h = val[j], reach[j]
                v, g = (x + y, 1 + g + h) if op == "add" else (x * y, 1 + abs(y) * g + abs(x) * h)
            elif op == "tanh":
                v = math.tanh(x)
                g = 1 + (1 - v * v) * g
            elif op == "exp":
                need(-2000 <= x <= 14, "the input of exp is from -2000 to 14")
                v = math.exp(x)
                g = 1 + v * g
            else:
                p = float(row[2])
                need(-3 <= p <= 6, "a power is from -3 to 6")
                need(x >= 0 or p == int(p), "a negative value needs a whole power")
                need(x != 0 or p == 0 or p >= 1, "0 needs the power 0 or at least 1")
                v = x ** p
                g = 1 + (0.0 if p == 0 else abs(p * x ** (p - 1)) * g)
        need(abs(v) <= 1e6 and g <= 1e6 + 1, "a value or a slope is too large")
        val.append(v)
        reach.append(g)
need(total <= 20000, "the sum of n is at most 20000")

need(AT == len(DATA), "extra lines at the end")
