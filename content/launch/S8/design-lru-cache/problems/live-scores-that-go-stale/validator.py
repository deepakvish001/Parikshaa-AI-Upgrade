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


cap, life, q = ints(3, 1, 10**6)
need(cap <= 10**5 and q <= 40000, "capacity or q too large")
last, asks = 0, 0
for _ in range(q):
    p = line().split()
    size = {"S": 4, "R": 3, "C": 2}
    need(p[0] in size and len(p) == size[p[0]], "bad operation")
    t = int(p[1])
    need(last <= t <= 10**6, "time goes back or is too large")
    last = t
    if p[0] != "C":
        need(1 <= int(p[2]) <= 10**5, "match out of range")
    if p[0] == "S":
        need(0 <= int(p[3]) <= 1000, "score out of range")
    asks += p[0] != "S"
need(asks > 0, "nothing to print")

need(AT == len(DATA), "extra lines at the end")
