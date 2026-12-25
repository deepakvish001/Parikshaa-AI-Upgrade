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


n, q = ints(2, 1, 10**5)
need(n <= 40000 and q <= 20000, "n or q too large")
if n > 1:
    up = ints(n - 1, 1, n)
    for i, p in enumerate(up):
        need(p < i + 2, "parent must be smaller")
total = 0
for _ in range(q):
    a = [int(x) for x in line().split()]
    need(len(a) >= 3 and len(a) == 2 + a[0] and 1 <= a[1] <= a[0], "bad day")
    need(len(set(a[2:])) == a[0] and all(1 <= x <= n for x in a[2:]), "points must be different and in range")
    total += a[0]
need(total <= 60000, "too many complaints")

need(AT == len(DATA), "extra lines at the end")
