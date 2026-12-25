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


n, q, cap = ints(3, 0)
need(1 <= n <= 30000 and 1 <= q <= 25000 and cap <= 10**9, "n, q or C out of range")
ints(n, -10**9, 10**9)
asked = 0
for _ in range(q):
    kind, i, v = ints(3, -10**9, 10**9)
    need(kind in (1, 2) and 1 <= i <= n, "bad operation")
    if kind == 2:
        need(0 <= v <= cap, "w must be at most C")
        asked += 1
need(asked > 0, "no march")

need(AT == len(DATA), "extra lines at the end")
