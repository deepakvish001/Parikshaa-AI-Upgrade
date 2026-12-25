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


t, = ints(1, 1, 200)
total = 0
for _ in range(t):
    a = line().split()
    need(len(a) == 4, "four numbers expected")
    n, m, w, b = map(int, a)
    need(1 <= n <= 2000 and 1 <= m <= 20 and 1 <= w <= 50 and 1 <= b <= 20, "size out of range")
    total += n
    ints(n, 0, 1000)
    limits = ints(m, 0, 1000)
    need(all(x < y for x, y in zip(limits, limits[1:])), "limits must increase")
need(total <= 20000, "sum of n is too large")

need(AT == len(DATA), "extra lines at the end")
