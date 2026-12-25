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


n, c, q = ints(3, 1, 10**5)
need(n <= 50000 and q <= 25000, "n or q too large")
ints(n, -10**5, 10**5)
asked = 0
for _ in range(q):
    p = ints(None, -10**5, 10**5) if False else [int(t) for t in line().split()]
    if p[0] == 1:
        need(len(p) == 3 and 1 <= p[1] <= n and abs(p[2]) <= 10**5, "bad change")
    else:
        need(p[0] == 2 and len(p) == 4 and 1 <= p[1] <= p[2] <= n and 0 <= p[3] <= c, "bad question")
        asked += 1
need(asked >= 1, "no question")

need(AT == len(DATA), "extra lines at the end")
