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


n, q = ints(2, 1, 6 * 10**4)
need(n >= 2 and n % 2 == 0, "n must be even")
need(q <= 4 * 10**4, "q is out of range")
ints(n, 1, 10**6)
foe = {}
for _ in range(q):
    x, y = ints(2, 1, n)
    need(x != y, "x and y are the same explorer")
    if foe.get(x) == y:
        del foe[x], foe[y]
    else:
        need(x not in foe and y not in foe, "an explorer is in two quarrels")
        foe[x], foe[y] = y, x

need(AT == len(DATA), "extra lines at the end")
