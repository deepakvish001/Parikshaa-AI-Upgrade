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


n, q = ints(2, 1, 30000)
par = [0, 0]
if n > 1:
    up = ints(n - 1, 1)
    for i, x in enumerate(up):
        need(x < i + 2, "a parent must be smaller than its child")
    par += up
ints(n, 0, 10000)
size = [1] * (n + 1)
for i in range(n, 1, -1):
    size[par[i]] += size[i]
tin = [0] * (n + 1)
slot = [1] * (n + 1)
for i in range(2, n + 1):
    tin[i] = slot[par[i]]
    slot[par[i]] += size[i]
    slot[i] = tin[i] + 1
for _ in range(q):
    v, u = ints(2, 0, n)
    need(v >= 1, "v is a junction")
    if u:
        need(u != v and tin[v] <= tin[u] < tin[v] + size[v], "u must be below v")

need(AT == len(DATA), "extra lines at the end")
