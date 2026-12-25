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


n, m, r = ints(3, 0, 1500)
need(1 <= n <= 300, "n must be from 1 to 300")
for _ in range(n):
    a, b = ints(2, 0, 10**9)
    need(a <= b, "the second team costs at least as much as the first")
for _ in range(m + r):
    u, v, p = ints(3, 1, 10**9)
    need(u <= n and v <= n and u != v, "a line joins two different junctions")

need(AT == len(DATA), "extra lines at the end")
