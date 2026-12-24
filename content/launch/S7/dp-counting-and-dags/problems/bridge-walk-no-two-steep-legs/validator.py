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


n, m = ints(2, 0, 10**5)
need(n >= 2, "n must be at least 2")
out = [[] for _ in range(n + 1)]
deg = [0] * (n + 1)
for i in range(m):
    u, v, d, h = ints(4, 0, 10**6)
    need(1 <= u <= n and 1 <= v <= n and u != v and d >= 1 and h <= 1, "bad leg")
    out[u].append(v)
    deg[v] += 1
q = [u for u in range(1, n + 1) if deg[u] == 0]
for u in q:
    for v in out[u]:
        deg[v] -= 1
        if deg[v] == 0:
            q.append(v)
need(len(q) == n, "the legs form a circle")

need(AT == len(DATA), "extra lines at the end")
