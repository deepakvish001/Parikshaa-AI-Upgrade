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


t = ints(1, 1, 60)[0]
sw = sn = sm = 0
for _ in range(t):
    W, N, M, q = ints(4, 1, 100000)
    need(M <= 50000 and q <= 50, "M at most 50000, q at most 50")
    sw += W
    sn += N
    sm += M
    ints(N, 0, W - 1)
    ints(M, 0, W - 1)
    ints(q, 1, 200000)
need(sw <= 200000 and sn <= 100000 and sm <= 50000, "the sums are in their limits")

need(AT == len(DATA), "extra lines at the end")
