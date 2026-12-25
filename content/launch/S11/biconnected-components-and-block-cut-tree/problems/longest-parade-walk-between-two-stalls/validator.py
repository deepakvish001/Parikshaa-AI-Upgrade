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
need(2 <= n <= 25000 and n - 1 <= m <= 37500 and q <= 15000, "sizes")
near = [[] for _ in range(n + 1)]
seen = set()
for _ in range(m):
    a, b, w = ints(3, 1, 10**9)
    need(a <= n and b <= n and a != b and (min(a, b), max(a, b)) not in seen, "loop or double lane")
    seen.add((min(a, b), max(a, b)))
    near[a].append(b)
    near[b].append(a)
for _ in range(q):
    u, v = ints(2, 1, n)
    need(u != v, "same stall")
disc = [0] * (n + 1)
par = [0] * (n + 1)
used = [False] * (n + 1)
disc[1] = t = 1
work = [(1, iter(near[1]))]
while work:
    x, rest = work[-1]
    for y in rest:
        if not disc[y]:
            t += 1
            disc[y] = t
            par[y] = x
            work.append((y, iter(near[y])))
            break
        if y != par[x] and disc[y] < disc[x]:
            z = x
            while z != y:
                need(not used[z], "a lane is in two loops")
                used[z] = True
                z = par[z]
    else:
        work.pop()
need(t == n, "not connected")

need(AT == len(DATA), "extra lines at the end")
