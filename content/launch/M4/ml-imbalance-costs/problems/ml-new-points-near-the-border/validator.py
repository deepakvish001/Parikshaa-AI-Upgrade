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
total, made, ill = 0, 0, 0
for _ in range(t):
    n, d, k, m = ints(4, 1, 10000)
    need(n >= 3 and d <= 6 and k <= 20 and k < n and m <= 2000, "sizes")
    r = 0
    for _ in range(n):
        row = ints(d + 1, -1000, 1000)
        need(row[-1] in (0, 1), "a label is 0 or 1")
        r += row[-1]
    need(r >= 2, "at least 2 sick rows")
    ints(m, 0, k - 1)
    ints(m, 0, 100)
    total, made, ill = total + n, made + m, ill + r
need(total <= 10000 and made <= 2000 and ill <= 500, "sums over all cases")

need(AT == len(DATA), "extra lines at the end")
