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


n, m = ints(2, 0)
need(1 <= n <= 30000 and n - 1 <= m <= 45000, "n or m is out of range")
near, seen = [[] for _ in range(n + 1)], set()
for _ in range(m):
    u, v, w = ints(3, 1)
    need(u <= n and v <= n and w <= 10000 and u != v, "a road is wrong")
    need((min(u, v), max(u, v)) not in seen, "two roads join the same pair")
    seen.add((min(u, v), max(u, v)))
    near[u].append(v)
    near[v].append(u)
up, when, stack, clock = [0] * (n + 1), [0] * (n + 1), [1], 1
when[1] = 1
left, covered = [iter(x) for x in near], [False] * (n + 1)
while stack:
    v = stack[-1]
    x = next(left[v], None)
    if x is None:
        stack.pop()
    elif not when[x]:
        clock += 1
        when[x], up[x] = clock, v
        stack.append(x)
    elif when[x] < when[v] and x != up[v]:
        y = v
        while y != x:
            need(not covered[y], "a road lies on two rings")
            covered[y] = True
            y = up[y]
need(clock == n, "the city is not connected")

need(AT == len(DATA), "extra lines at the end")
