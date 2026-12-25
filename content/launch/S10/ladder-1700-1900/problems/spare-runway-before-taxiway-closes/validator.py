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


n, m, r = ints(3, 0, 40000)
need(n >= 1 and 1 <= r <= n, "bad n or r")
ints(n, 0, 10**9)
runs = ints(r, 1, n)
need(len(set(runs)) == r, "runway junctions repeat")
p = list(range(n + 1))
def root(x):
    while p[x] != x:
        p[x] = p[p[x]]
        x = p[x]
    return x
for _ in range(m):
    u, v = ints(2, 1, n)
    need(u != v, "a taxiway joins a junction to itself")
    p[root(u)] = root(v)
need(len({root(i) for i in range(1, n + 1)}) == 1, "not connected")

need(AT == len(DATA), "extra lines at the end")
