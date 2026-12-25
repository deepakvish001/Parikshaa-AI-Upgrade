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


n, m, k, s, E = line().split()
n, m, k, s, E = int(n), int(m), int(k), int(s), int(E)
need(2 <= n <= 40000 and n - 1 <= m <= 40000 and 1 <= k <= 20000 and 1 <= s <= n and 0 <= E <= 10**6, "first line out of range")
root = list(range(n + 1))
def find(x):
    while root[x] != x:
        root[x] = root[root[x]]
        x = root[x]
    return x
seen = set()
parts = n
for i in range(m):
    a, b = ints(2, 1, n)
    need(a != b and (min(a, b), max(a, b)) not in seen, "loop or double walkway")
    seen.add((min(a, b), max(a, b)))
    if find(a) != find(b):
        root[find(a)] = find(b)
        parts -= 1
need(parts == 1, "not connected")
prev = -1
for i in range(k):
    t, g = line().split()
    t, g = int(t), int(g)
    need(prev < t <= 10**6 and (i > 0 or t == 0) and 1 <= g <= n, "bad announcement")
    prev = t

need(AT == len(DATA), "extra lines at the end")
