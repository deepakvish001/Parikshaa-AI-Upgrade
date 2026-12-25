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


n, k, m = ints(3)
need(1 <= n <= 40000 and 1 <= k <= min(n, 20) and 0 <= m <= 50000, "n, k or m is out of range")
arrows, used = [], []
for _ in range(k):
    row = ints(None, 1, n)
    need(row[0] == len(row) - 1 and row[0] >= 1, "len does not match the stations")
    used += row[1:]
    arrows += list(zip(row[1:], row[2:]))
need(sorted(used) == list(range(1, n + 1)), "every station must be on exactly one line")
for _ in range(m):
    u, v = ints(2, 1, n)
    arrows.append((u, v))
need(len(set(arrows)) == len(arrows), "a hop is repeated")
out, deg = [[] for _ in range(n + 1)], [0] * (n + 1)
for u, v in arrows:
    out[u].append(v)
    deg[v] += 1
todo = [v for v in range(1, n + 1) if deg[v] == 0]
for u in todo:
    for v in out[u]:
        deg[v] -= 1
        if deg[v] == 0:
            todo.append(v)
need(len(todo) == n, "a way leads back to its start")

need(AT == len(DATA), "extra lines at the end")
