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


n, m, q = ints(3, 0, 2 * 10**4)
need(n >= 1 and q >= 1, "size")
ints(n, 0, 10**6)
for k in range(1, m + 1):
    p, h, x = ints(3, 0, 10**6)
    need(p < k and 1 <= h <= n, "bad plan")
for _ in range(q):
    v, l, r = ints(3, 0, 2 * 10**4)
    need(v <= m and 1 <= l <= r <= n, "bad question")

need(AT == len(DATA), "extra lines at the end")
