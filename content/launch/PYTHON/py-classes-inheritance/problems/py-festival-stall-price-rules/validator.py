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


n, q = ints(2, 1)
need(n <= 500 and q <= 3000, "n or q is too large")


def spec(p):
    need(p[0] in ("plain", "free", "off"), "unknown rule")
    need(len(p) == {"plain": 1, "free": 2, "off": 3}[p[0]], "wrong length")
    if p[0] == "free":
        need(1 <= int(p[1]) <= 1000, "bad k")
    if p[0] == "off":
        need(1 <= int(p[2]) <= int(p[1]) <= 1000000, "bad step or off")


for _ in range(n):
    spec(line().split())
depth = [0] * n
for _ in range(q):
    p = line().split()
    need(p[0] in ("sell", "quote", "rule", "also", "coupon", "total"), "unknown command")
    i = int(p[1])
    need(1 <= i <= n, "no such stall")
    if p[0] in ("sell", "quote"):
        need(len(p) == 4 and 1 <= int(p[2]) <= 1000 and 1 <= int(p[3]) <= 1000, "bad sale")
    elif p[0] in ("rule", "also"):
        spec(p[2:])
    elif p[0] == "coupon":
        need(len(p) == 3 and 1 <= int(p[2]) <= 1000000, "bad coupon")
    else:
        need(len(p) == 2, "wrong length")
    if p[0] == "rule":
        depth[i - 1] = 0
    elif p[0] in ("also", "coupon"):
        depth[i - 1] += 1
        need(depth[i - 1] <= 30, "too many wrappers")

need(AT == len(DATA), "extra lines at the end")
