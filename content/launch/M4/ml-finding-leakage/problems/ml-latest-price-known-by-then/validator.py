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
rows = bills = 0
for _ in range(t):
    n, q, default = ints(3, -1, 20000)
    need(n >= 1 and q >= 1 and default <= 9999, "n, q or default is out of range")
    rows += n
    bills += q
    for _ in range(n):
        item, start, typed, price = ints(4, 0, 999999)
        need(1 <= item <= 99999 and start <= typed and price <= 9999, "a price row is out of range")
    for _ in range(q):
        item, day = ints(2, 0, 999999)
        need(1 <= item <= 99999, "an item is out of range")
need(rows <= 20000 and bills <= 20000, "the sums of n and q are at most 20000")

need(AT == len(DATA), "extra lines at the end")
