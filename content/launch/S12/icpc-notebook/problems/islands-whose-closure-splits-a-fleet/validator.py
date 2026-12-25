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


n, m, q = ints(3, 1, 60000)
need(2 <= n <= 30000 and q <= 30000 and m >= n - 1, "size")
link = list(range(n + 1))
def root(x):
    while link[x] != x:
        link[x] = link[link[x]]
        x = link[x]
    return x
parts = n
for _ in range(m):
    u, v = ints(2, 1, n)
    need(u != v, "a channel to itself")
    if root(u) != root(v):
        link[root(u)] = root(v)
        parts -= 1
need(parts == 1, "not connected")
total = 0
for _ in range(q):
    row = [int(s) for s in line().split()]
    k = row[0]
    need(len(row) == k + 1 and 1 <= k <= n, "bad fleet")
    need(len(set(row[1:])) == k and all(1 <= x <= n for x in row[1:]), "bad island")
    total += k
need(total <= 60000, "too many ships")

need(AT == len(DATA), "extra lines at the end")
