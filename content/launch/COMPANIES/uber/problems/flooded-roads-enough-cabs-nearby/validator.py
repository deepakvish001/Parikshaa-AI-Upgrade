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


n, m, d, q = ints(4, 0, 2 * 10**4)
need(n >= 1 and q >= 1 and d <= m, "n, q at least 1 and d at most m")
ints(n, 0, 10**4)
for _ in range(m):
    a, b = ints(2, 1, n)
    need(a != b, "a road joins two different junctions")
if d:
    c = ints(d, 1, m)
    need(len(set(c)) == d, "flooded road numbers must differ")
for _ in range(q):
    u, k = ints(2, 1, 10**9)
    need(u <= n, "u out of range")

need(AT == len(DATA), "extra lines at the end")
