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
stalls = people = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 3, "k, m and tau")
    k, m, tau = int(head[0]), int(head[1]), float(head[2])
    need(1 <= k <= 1000 and 1 <= m <= 20000 and 0.01 <= tau <= 1000000, "k, m or tau out of range")
    stalls += k
    people += m
    s = [float(x) for x in line().split()]
    need(len(s) == k and all(-1000000 <= x <= 1000000 for x in s), "k scores up to a million")
    u = [float(x) for x in line().split()]
    need(len(u) == m and all(0 <= x < 1 for x in u), "m draws from 0 to 1")
    w = [math.exp((x - max(s)) / tau) for x in s] if k <= 60 else None
    if w:
        run = 0.0
        for x in w:
            run += x / math.fsum(w)
            need(all(abs(run - y) > 1e-8 for y in u), "a running total is too close to a draw")
need(stalls <= 5000 and people <= 20000, "the sums of k and m")

need(AT == len(DATA), "extra lines at the end")
