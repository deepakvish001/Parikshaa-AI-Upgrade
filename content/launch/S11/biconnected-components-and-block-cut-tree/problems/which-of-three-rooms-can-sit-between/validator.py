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
need(n <= 30000 and n - 1 <= m <= 40000 and q <= 15000, "sizes")
root = list(range(n + 1))
def find(x):
    while root[x] != x:
        root[x] = root[root[x]]
        x = root[x]
    return x
seen = set()
for _ in range(m):
    u, v = ints(2, 1, n)
    need(u != v and (min(u, v), max(u, v)) not in seen, "loop or double passage")
    seen.add((min(u, v), max(u, v)))
    root[find(u)] = find(v)
need(len({find(x) for x in range(1, n + 1)}) == 1, "not connected")
for _ in range(q):
    need(len(set(ints(3, 1, n))) == 3, "rooms must differ")

need(AT == len(DATA), "extra lines at the end")
