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
need(q <= 10000, "too many stories")
root = list(range(n + 1))
for _ in range(n - 1):
    u, v = ints(2, 1, n)
    while root[u] != u:
        root[u] = root[root[u]]
        u = root[u]
    while root[v] != v:
        root[v] = root[root[v]]
        v = root[v]
    need(u != v, "the corridors do not form a tree")
    root[u] = v
for _ in range(q):
    s1, a, b, s2, c, d = ints(6, 0, 10**9)
    need(min(a, b, c, d) >= 1 and max(a, b, c, d) <= n, "a room is out of range")

need(AT == len(DATA), "extra lines at the end")
