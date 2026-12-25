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


n, q = ints(2, 1, 20000)
need(q <= 15000, "q is too large")
root = list(range(n + 1))
def find(v):
    while root[v] != v:
        root[v] = root[root[v]]
        v = root[v]
    return v
for _ in range(n - 1):
    x, y = ints(2, 1, n)
    x, y = find(x), find(y)
    need(x != y, "the belts must form a tree")
    root[x] = y
for _ in range(q):
    a, b, t, c, d, u = ints(6, 0, 100000)
    need(1 <= min(a, b, c, d) and max(a, b, c, d) <= n, "a junction out of range")

need(AT == len(DATA), "extra lines at the end")
