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


n, m = ints(2, 0, 60000)
need(1 <= n <= 30000, "n")
total = 0
for _ in range(m):
    a = ints(None, 1)
    need(1 <= a[0] <= 60000 and len(a) == a[1] + 2 and a[1] >= 1, "route")
    need(len(set(a[2:])) == a[1] and all(1 <= s <= n for s in a[2:]), "stops")
    total += a[1]
need(total <= 120000, "total length")

need(AT == len(DATA), "extra lines at the end")
