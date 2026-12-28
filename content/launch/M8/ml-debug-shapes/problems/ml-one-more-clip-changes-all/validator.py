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
    need(len(head) == 3, "n, c and bar")
    n, c, bar = int(head[0]), int(head[1]), float(head[2])
    need(1 <= n <= 5000 and 2 <= c <= 10 and 0 < bar < 1, "n, c or bar out of range")
    total += n
    for _ in range(n):
        z = [float(v) for v in line().split()]
        need(len(z) == c and all(-1000 <= v <= 1000 for v in z), "c scores from -1000 to 1000")
        top = max(z)
        need(abs(1 / sum(math.exp(v - top) for v in z) - bar) > 0.000001, "the largest chance is too close to bar")
need(total <= 5000, "the sum of n is at most 5000")

need(AT == len(DATA), "extra lines at the end")
