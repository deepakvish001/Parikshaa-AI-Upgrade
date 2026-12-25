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


n, m = ints(2, 1, 100000)
need(n <= 50000, "too many cells")
root = list(range(n + 1))
def find(x):
    while root[x] != x:
        root[x] = root[root[x]]
        x = root[x]
    return x
for _ in range(n - 1):
    u, v = ints(2, 1, n)
    a, b = find(u), find(v)
    need(a != b, "the corridors must form a tree")
    root[a] = b
total = 0
for _ in range(m):
    row = line().split()
    need(all(t.isdigit() for t in row) and len(row) >= 2, "bad gang line")
    k = int(row[0])
    need(k == len(row) - 1, "wrong number of cells")
    cells = [int(t) for t in row[1:]]
    need(len(set(cells)) == k and all(1 <= c <= n for c in cells), "bad cells")
    total += k
need(total <= 100000, "too many members")

need(AT == len(DATA), "extra lines at the end")
