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


n, q, k = ints(3, 0)
need(1 <= n <= 3 * 10**4 and 1 <= q <= 3 * 10**4, "bad sizes")
need(k <= n - 1, "too many passes")
for i in range(2, n + 1):
    p, t, s = ints(3, 1)
    need(p < i, "parent must be smaller")
    need(t <= 10**6 and s <= 10**9, "money too large")
for _ in range(q):
    ints(2, 1, n)

need(AT == len(DATA), "extra lines at the end")
