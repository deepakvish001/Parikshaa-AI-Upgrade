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


n, q = ints(2, 1)
need(n <= 30000 and q <= 60000, "too large")
rows = [ints(3, 0, 10**6) for _ in range(n)]
ops = line().split()
need(len(ops) == q and all(o in ("n", "h") for o in ops), "bad operations")
need(len({r[0] for r in rows}) == n, "numbers repeat")
seen = set()
stack = [(1, 0, 10**6 + 1)]
while stack:
    i, lo, hi = stack.pop()
    need(1 <= i <= n and i not in seen, "not a tree")
    seen.add(i)
    v, l, r = rows[i - 1]
    need(lo < v < hi and v >= 1, "not a search tree")
    if l:
        stack.append((l, lo, v))
    if r:
        stack.append((r, v, hi))
need(len(seen) == n, "a node is not reached")

need(AT == len(DATA), "extra lines at the end")
