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


head = ints(2)
n, limit = head
need(1 <= n <= 5 * 10**4, "n out of range")
need(-10**10 <= limit <= 10**10, "limit out of range")
ints(n, -10**5, 10**5)
if n > 1:
    up = ints(n - 1, 1)
    kids = {}
    for i, u in enumerate(up):
        need(u < i + 2, f"the parent of plot {i + 2} must be smaller")
        kids[u] = kids.get(u, 0) + 1
        need(kids[u] <= 2, "a plot leads to at most two plots")

need(AT == len(DATA), "extra lines at the end")
