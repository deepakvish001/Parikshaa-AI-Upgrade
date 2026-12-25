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


t, = ints(1, 1, 100)
rows = 0
for _ in range(t):
    k, q = ints(2, 1, 50)
    need(k <= 10, "too many desks")
    total = 0
    for _ in range(k):
        r, = ints(1, 0, 5000)
        total += r
        for _ in range(r):
            ints(2, 1, 1000000)
    need(total >= 1, "no rows")
    ints(q, 0, total - 1)
    rows += total
need(rows <= 5000, "too many rows")

need(AT == len(DATA), "extra lines at the end")
