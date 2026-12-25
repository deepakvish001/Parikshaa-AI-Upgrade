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


n, m, budget = ints(3, 0, 10**9)
need(1 <= n <= 4 * 10**4 and 1 <= m <= 4 * 10**4, "sizes")
if n > 1:
    par = ints(n - 1, 1)
    for i, p in enumerate(par):
        need(p < i + 2, "parent must be smaller than the pole")
    ints(n - 1, 1, 1000)
else:
    line()
    line()
ints(m, 1, n)

need(AT == len(DATA), "extra lines at the end")
