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


k = ints(1, 2, 20000)[0]
last = None
first = None
for i in range(k):
    x, y = ints(2, -10**6, 10**6)
    need(last is None or x > last, "river x must strictly increase")
    if first is None:
        first = x
    last = x
n = ints(1, 1, 15000)[0]
for i in range(n):
    a, b, c, d = ints(4, -10**6, 10**6)
    need(first <= a <= last and first <= c <= last, "an order is outside the river's x range")

need(AT == len(DATA), "extra lines at the end")
