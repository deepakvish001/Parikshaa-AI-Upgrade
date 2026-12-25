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


n, t, q = ints(3, 1)
need(n <= 10**5 and t <= 25000 and q <= 12000, "n, t or q is too large")
for _ in range(t):
    l, r, v = ints(3, 0)
    need(1 <= l <= r <= n, "1 <= l <= r <= n")
    need(v <= 1000, "v is too large")
for _ in range(q):
    l, r, a, b = ints(4, 1)
    need(l <= r <= n, "l <= r <= n")
    need(a <= b <= t, "a <= b <= t")

need(AT == len(DATA), "extra lines at the end")
