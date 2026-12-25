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
root = list(range(n + 1))

def find(x):
    while root[x] != x:
        root[x] = root[root[x]]
        x = root[x]
    return x

for _ in range(n - 1):
    x, y, w = ints(3, 1, 10**9)
    need(x <= n and y <= n, "station out of range")
    a, b = find(x), find(y)
    need(a != b, "the cables must form a tree")
    root[a] = b
total = 0
for _ in range(q):
    row = [int(t) for t in line().split()]
    need(len(row) >= 2 and 1 <= row[0] <= n and row[1] == len(row) - 2, "bad report")
    need(len(set(row[2:])) == row[1] and all(1 <= j < n for j in row[2:]), "bad cable numbers")
    total += row[1]
need(total <= 20000, "too many broken cables")

need(AT == len(DATA), "extra lines at the end")
