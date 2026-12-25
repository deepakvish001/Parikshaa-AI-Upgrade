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


n, q = ints(2, 1, 10**5)
need(n <= 40000 and q <= 30000, "n or q too large")
up = [0, 0]
if n > 1:
    up += ints(n - 1, 1, n)
    for i in range(2, n + 1):
        need(up[i] < i, "parent must be smaller")
ints(n, 0, n)
tin = [0] * (n + 1)
size = [1] * (n + 1)
for i in range(n, 1, -1):
    size[up[i]] += size[i]
free = [1] * (n + 1)
for i in range(2, n + 1):
    tin[i] = free[up[i]]
    free[up[i]] += size[i]
    free[i] = tin[i] + 1
for _ in range(q):
    u, v = ints(2, 1, n)
    need(tin[v] <= tin[u] < tin[v] + size[v], "v must be on the way from u to pole 1")

need(AT == len(DATA), "extra lines at the end")
