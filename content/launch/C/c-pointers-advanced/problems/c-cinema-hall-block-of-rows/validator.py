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


rows, q = ints(2, 1)
need(rows <= 12000 and q <= 1000, "rows or q is too large")
for _ in range(rows):
    ints(8, -100000, 100000)
used = 0
for _ in range(q):
    a = ints()
    need(len(a) >= 4, "a query is too short")
    kind, h, left, w = a[:4]
    need(kind in (1, 2) and 1 <= h <= rows and left >= 1 and w >= 1 and left + w - 1 <= 8, "a query is out of range")
    if kind == 1:
        need(len(a) == 4, "too many numbers")
    else:
        need(len(a) == 4 + h and all(1 <= r <= rows for r in a[4:]), "the chosen rows are wrong")
        used += h
need(used <= 10000, "too many chosen rows")

need(AT == len(DATA), "extra lines at the end")
