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
need(n <= 20000, "too many workers")
up = [0, 0]
if n > 1:
    up += ints(n - 1, 1)
    for i in range(2, n + 1):
        need(up[i] < i, "senior must be smaller")
depth = [0] * (n + 1)
enter = [0] * (n + 1)
size = [1] * (n + 1)
for i in range(n, 1, -1):
    size[up[i]] += size[i]
free = [1] * (n + 1)
for i in range(1, n + 1):
    if i > 1:
        enter[i] = free[up[i]]
        free[up[i]] += size[i]
    free[i] = enter[i] + 1
for _ in range(m):
    u, v, w = ints(3, 1, 10**9)
    need(u <= n and v <= n, "no such worker")
    need(enter[v] <= enter[u] < enter[v] + size[v], "v must be above u")

need(AT == len(DATA), "extra lines at the end")
