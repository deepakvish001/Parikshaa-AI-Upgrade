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


n, m, q = ints(3, 1)
need(2 <= n <= 30000 and 1 <= m <= 40000 and 1 <= q <= 30000, "n, m or q out of range")
ints(n, 1, 50)
seen = set()
for _ in range(m):
    u, v = ints(2, 1, n)
    need(u != v, "a road joins a village to itself")
    pair = (min(u, v), max(u, v))
    need(pair not in seen, "two roads join the same villages")
    seen.add(pair)
for _ in range(q):
    v, p = ints(2, 1)
    need(v <= n and p <= 50, "a change is out of range")

need(AT == len(DATA), "extra lines at the end")
