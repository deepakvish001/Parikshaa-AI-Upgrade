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


n, c, q = ints(3, 1, 10**9)
need(n <= 25000 and q <= 25000, "n and q are at most 25000")
ints(n, -10**9, 10**9)
root = list(range(n + 1))


def find(v):
    while root[v] != v:
        root[v] = root[root[v]]
        v = root[v]
    return v


for _ in range(n - 1):
    u, v = ints(2, 1, n)
    need(find(u) != find(v), "the passages must form a tree")
    root[find(u)] = find(v)
for _ in range(q):
    row = line().split()
    need(len(row) in (3, 4), "an operation has 3 or 4 numbers")
    op = [int(t) for t in row]
    if op[0] == 1:
        need(len(op) == 3 and 1 <= op[1] <= n and -10**9 <= op[2] <= 10**9, "bad change")
    else:
        need(op[0] == 2 and len(op) == 4 and 1 <= op[1] <= n and 1 <= op[2] <= n and 0 <= op[3] <= c, "bad walk")

need(AT == len(DATA), "extra lines at the end")
