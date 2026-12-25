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


T = ints(1, 1, 10**4)[0]
sn = sm = 0
for _ in range(T):
    n, k, m = ints(3, 0, 10**5)
    need(4 <= n and 2 <= k <= n - 2 and m <= 60000, "n, k or m is out of range")
    sn += n
    sm += m
    seen = set()
    for _ in range(m):
        u, v = ints(2, 1, n)
        need(u != v, "a member is not his own friend")
        e = (min(u, v), max(u, v))
        need(e not in seen, "a pair is given twice")
        seen.add(e)
need(sn <= 10**5 and sm <= 60000, "the sums are too large")

need(AT == len(DATA), "extra lines at the end")
