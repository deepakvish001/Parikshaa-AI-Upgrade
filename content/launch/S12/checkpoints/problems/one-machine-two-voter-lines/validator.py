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


n, d, k, m, r = ints(5)
need(1 <= n <= 30000 and 1 <= d <= 10**5 and 1 <= k <= 30000 and 1 <= m <= 30000 and 0 <= r <= 10**5, "a number of line 1 is out of range")
last = 0
for _ in range(n):
    a, s, w = ints(3, 0, 10**9)
    need(a >= last, "arrivals must not decrease")
    need(s <= 1, "s must be 0 or 1")
    last = a

need(AT == len(DATA), "extra lines at the end")
