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


n, m = ints(2, 3, 40000)
need(n <= 10**4 and m >= n, "n or m is out of range")
near = [[] for _ in range(n)]
seen = set()
for _ in range(m):
    x, y = ints(2, 1, n)
    need(x != y and (min(x, y), max(x, y)) not in seen, "a pair is given twice or with oneself")
    seen.add((min(x, y), max(x, y)))
    near[x - 1].append(y - 1)
    near[y - 1].append(x - 1)
for i in range(n):
    row = ints(None, 1, 10**5)
    need(row[0] == len(row) - 1 and row[0] <= 10, "a line of colours has the wrong length")
    need(len(set(row[1:])) == row[0], "a colour is given twice")
    need(len(near[i]) <= min(8, row[0]), "too many rivals")
# nobody may cut the club: low points on a depth-first walk
when = [-1] * n
low = [0] * n
when[0] = 0
clock, below = 1, 0
stack = [(0, -1, 0)]
while stack:
    v, up, i = stack.pop()
    if i < len(near[v]):
        stack.append((v, up, i + 1))
        w = near[v][i]
        if when[w] < 0:
            when[w] = low[w] = clock
            clock += 1
            stack.append((w, v, 0))
        elif w != up:
            low[v] = min(low[v], when[w])
    elif up >= 0:
        low[up] = min(low[up], low[v])
        if up == 0:
            below += 1
        else:
            need(low[v] < when[up], "one member holds the club together")
need(clock == n and below == 1, "the club is not linked well enough")

need(AT == len(DATA), "extra lines at the end")
