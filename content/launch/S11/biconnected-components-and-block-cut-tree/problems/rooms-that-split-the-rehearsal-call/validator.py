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
need(2 <= n <= 30000 and n - 1 <= m <= 40000 and q <= 20000, "n, m or q out of range")
root = list(range(n + 1))
def top(x):
    while root[x] != x:
        root[x] = root[root[x]]
        x = root[x]
    return x
seen = set()
for _ in range(m):
    a, b = ints(2, 1, n)
    need(a != b, "self corridor")
    need((min(a, b), max(a, b)) not in seen, "corridor repeats")
    seen.add((min(a, b), max(a, b)))
    root[top(a)] = top(b)
need(all(top(i) == top(1) for i in range(1, n + 1)), "not connected")
total = 0
for _ in range(q):
    row = [int(x) for x in line().split()]
    k = row[0]
    need(1 <= k <= n and len(row) == k + 1, "bad list length")
    need(all(1 <= x <= n for x in row[1:]) and len(set(row[1:])) == k, "bad or repeated room")
    total += k
need(total <= 60000, "sum of k too large")

need(AT == len(DATA), "extra lines at the end")
