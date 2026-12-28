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


def numbers(count, top, unit):
    row = [float(v) for v in line().split()]
    need(len(row) == count and all(abs(v) <= top and v * unit % 1 == 0 for v in row), "a row of numbers is wrong")


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    k, d, c = ints(3, 1, 5000)
    need(k <= 4 and d <= 8, "k or d too large")
    sizes = ints(k, 1, 32)
    wide = d
    for q in sizes:
        for _ in range(wide):
            numbers(q, 4, 4)
        numbers(q, 60, 4)
        wide = q
    for _ in range(c):
        m = ints(1, 1, 5000)[0]
        total += m
        for _ in range(m):
            numbers(d, 8, 8)
need(total <= 5000, "at most 5000 rows")

need(AT == len(DATA), "extra lines at the end")
