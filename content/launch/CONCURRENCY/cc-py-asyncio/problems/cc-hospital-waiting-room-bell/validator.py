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


n, w, m = ints(3, 0, 200)
need(1 <= n <= 100 and 1 <= w <= 10, "bad sizes")
ints(n, 1, w)
for _ in range(m):
    a = list(map(int, line().split()))
    need(a and 1 <= a[0] <= 10 and len(a) == 2 * a[0] + 1, "bad moment")
    for kind, x in zip(a[1::2], a[2::2]):
        need(kind in (1, 2) and 1 <= x <= (n if kind == 1 else w), "bad pair")

need(AT == len(DATA), "extra lines at the end")
