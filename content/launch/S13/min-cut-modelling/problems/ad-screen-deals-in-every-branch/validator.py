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


n, m = ints(2, 1, 30000)
up = [0, 0]
if n > 1:
    up += ints(n - 1, 1, n)
for i in range(2, n + 1):
    need(up[i] < i, "a parent must be smaller than its station")
ints(n, 0, 10**6)
kids = [[] for _ in range(n + 1)]
for i in range(2, n + 1):
    kids[up[i]].append(i)
start, stop, clock = [0] * (n + 1), [0] * (n + 1), 0
todo = [1]
order = []
while todo:
    x = todo.pop()
    start[x] = clock
    clock += 1
    order.append(x)
    todo += kids[x]
size_of = [1] * (n + 1)
for x in reversed(order):
    stop[x] = start[x] + size_of[x]
    size_of[up[x]] += size_of[x]
for _ in range(m):
    v, u, p = ints(3, 1, 10**6)
    need(u <= n and v <= n, "a station number is at most n")
    need(start[u] <= start[v] < stop[u], "u must lie on the way from v to station 1")

need(AT == len(DATA), "extra lines at the end")
