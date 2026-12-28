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
sn = sm = 0
for _ in range(t):
    n, m = ints(2, 1, 40000)
    sn += n
    sm += m
    row = line().split()
    need(len(row) == n and all(-100 <= float(v) <= 100 for v in row), "n amounts from -100 to 100")
    val = [float(v) for v in row]
    big = [1.0] * n
    for k in range(m):
        s = line().split()
        need(len(s) == 3 and s[0] in ("add", "mul", "max", "tanh"), "a step is op a b")
        a, b = int(s[1]), int(s[2])
        need(0 <= a < n + k and 0 <= b < n + k, "a step uses results that are there")
        p, q = val[a], val[b]
        if s[0] == "add":
            val.append(p + q)
            big.append(big[a] + big[b])
        elif s[0] == "mul":
            val.append(p * q)
            big.append(big[a] * abs(q) + big[b] * abs(p))
        elif s[0] == "max":
            need(p == q or abs(p - q) >= 1e-9, "max compares equal or clearly different results")
            val.append(max(p, q))
            big.append(max(big[a], big[b]))
        else:
            need(a == b, "tanh repeats a")
            val.append(math.tanh(p))
            big.append(big[a])
        need(abs(val[-1]) <= 10000 and big[-1] <= 1000000, "results and pulls stay small")
need(sn <= 20000 and sm <= 40000, "the sums of n and m are limited")

need(AT == len(DATA), "extra lines at the end")
