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


n, m = ints(2, 1)
need(2 <= n <= 40000 and n - 1 <= m <= 55000, "n or m is out of range")
out, waiting, seen = [[] for _ in range(n + 1)], [0] * (n + 1), set()
for _ in range(m):
    u, v = ints(2, 1, n)
    need(u != v and (u, v) not in seen, "a track is given twice or joins a station to itself")
    seen.add((u, v))
    out[u].append(v)
    waiting[v] += 1
# with station 1 as the only start and no round trip, every station is reached from the depot
need(waiting[1] == 0 and all(waiting[2:]), "a station other than the depot has no track into it, or the depot has one")
order = [1]
for v in order:
    for x in out[v]:
        waiting[x] -= 1
        if waiting[x] == 0:
            order.append(x)
need(len(order) == n, "the tracks make a round trip")
g = ints(1, 1, 30000)[0]
total = 0
for _ in range(g):
    crew = [int(x) for x in line().split()]
    need(len(crew) >= 3 and len(crew) == crew[0] + 2, "a crew has a wrong number of stations")
    need(1 <= crew[1] <= crew[0], "r is out of range")
    need(all(2 <= x <= n for x in crew[2:]) and len(set(crew[2:])) == crew[0], "a crew has a wrong or repeated station")
    total += crew[0]
need(total <= 30000, "there are too many teams")

need(AT == len(DATA), "extra lines at the end")
