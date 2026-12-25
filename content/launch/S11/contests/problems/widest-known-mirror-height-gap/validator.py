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


n, m = ints(2, 0, 30000)
need(n >= 1, "n")
up = list(range(n + 1))
off = [0] * (n + 1)
def find(x):
    path = []
    while up[x] != x:
        path.append(x)
        x = up[x]
    for y in reversed(path):
        if up[y] != x:
            off[y] += off[up[y]]
            up[y] = x
    return x
for _ in range(m):
    u, v, d = ints(3, -10**9, 10**9)
    need(1 <= u <= n and 1 <= v <= n and u != v, "segments")
    a, b = find(u), find(v)
    if a == b:
        need(off[v] - off[u] == d, "readings contradict each other")
    else:
        up[b] = a
        off[b] = off[u] + d - off[v]

need(AT == len(DATA), "extra lines at the end")
