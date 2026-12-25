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


n, q = ints(2, 1)
need(n <= 100000 and 2 <= q <= 60000, "n or q is out of range")
asked = 0
for j in range(q):
    kind, a, b = ints(3)
    need(kind in (1, 2), "an event is 1 p x or 2 l r")
    if kind == 1:
        need(1 <= a <= n and 0 <= b <= 10**5, "p or x is out of range")
    else:
        need(1 <= a <= b <= n, "1 <= l <= r <= n does not hold")
        need(j > 0, "day 1 must open a counter")
    asked += kind == 2
need(asked > 0, "no question")

need(AT == len(DATA), "extra lines at the end")
