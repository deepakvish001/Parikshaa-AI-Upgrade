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
    head = line().split()
    need(len(head) == 5, "m, k, a, c and start")
    m, k = int(head[0]), int(head[1])
    a, c, start = map(float, head[2:])
    need(1 <= m <= 20000 and 0 <= k <= 1000000, "m from 1 to 20000, k from 0 to 1000000")
    need(0.01 <= a <= 100 and abs(c) <= 100 and abs(start) <= 100, "a, c and start in their ranges")
    total += m
    row = line().split()
    need(len(row) == m, "m rates")
    for word in row:
        r = float(word)
        need(0.0001 <= r <= 10, "a rate from 0.0001 to 10")
        q = round(1 - 2 * a * r, 9)
        if start != c and q != 0:
            log = math.log10(abs(start - c)) + k * math.log10(abs(q))
            need(not math.log10(999000) <= log <= math.log10(1001000), "a distance too near to 1000000")
need(total <= 20000, "the sum of m is at most 20000")

need(AT == len(DATA), "extra lines at the end")
