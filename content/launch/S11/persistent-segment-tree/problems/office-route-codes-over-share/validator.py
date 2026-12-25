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


n, q = ints(2, 1, 30000)
need(q <= 15000, "q is too large")
ints(n, 1, 10**9)
if n > 1:
    up = ints(n - 1, 1)
    for i, x in enumerate(up):
        need(x < i + 2, "a parent must be smaller than its child")
for _ in range(q):
    u, v, k = ints(3, 1, n if n > 5 else 30000)
    need(u <= n and v <= n and 2 <= k <= 5, "bad question")

need(AT == len(DATA), "extra lines at the end")
