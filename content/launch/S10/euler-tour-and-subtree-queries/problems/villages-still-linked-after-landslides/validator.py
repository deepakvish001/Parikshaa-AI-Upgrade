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


n, q = ints(2, 1, 50000)
need(n >= 2, "n at least 2")
par = [0, 0] + ints(n - 1, 1, n)
kids = [[] for _ in range(n + 1)]
for v in range(2, n + 1):
    kids[par[v]].append(v)
todo = [1]
seen = 0
while todo:
    v = todo.pop()
    seen += 1
    todo.extend(kids[v])
need(seen == n, "not a tree rooted at 1")
total = 0
for _ in range(q):
    parts = [int(x) for x in line().split()]
    k = parts[0]
    need(len(parts) == k + 1 and 1 <= k <= n - 1, "bad k")
    need(all(2 <= v <= n for v in parts[1:]), "village out of range")
    need(len(set(parts[1:])) == k, "villages repeat")
    total += k
need(total <= 50000, "sum of k too large")

need(AT == len(DATA), "extra lines at the end")
