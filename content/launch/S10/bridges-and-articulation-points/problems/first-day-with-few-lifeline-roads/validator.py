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


n, m, q, k = ints(4, 0, 40000)
need(n >= 1 and q <= 30000, "bad n or q")
up = list(range(n + 1))
def root(x):
    while up[x] != x:
        up[x] = up[up[x]]
        x = up[x]
    return x
parts = n
for i in range(m + q):
    u, v = ints(2, 1, n)
    need(u != v, "a road joins two different villages")
    if i < m and root(u) != root(v):
        up[root(u)] = root(v)
        parts -= 1
need(parts == 1, "the old roads must connect every village")

need(AT == len(DATA), "extra lines at the end")
