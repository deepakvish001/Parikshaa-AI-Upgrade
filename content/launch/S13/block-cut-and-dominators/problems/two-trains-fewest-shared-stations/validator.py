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


n, m = ints(2)
need(2 <= n <= 50000 and n - 1 <= m <= 70000, "n or m is out of range")
seen, out, deg = set(), [[] for _ in range(n + 1)], [0] * (n + 1)
for _ in range(m):
    u, v = ints(2, 1, n)
    need(u != v and (u, v) not in seen, "a link is repeated or joins a station to itself")
    seen.add((u, v))
    out[u].append(v)
    deg[v] += 1
need(all(deg[v] for v in range(2, n + 1)) and deg[1] == 0, "only the depot has no link into it")
todo = [1]
for u in todo:
    for v in out[u]:
        deg[v] -= 1
        if deg[v] == 0:
            todo.append(v)
need(len(todo) == n, "a train could come back to a station")

need(AT == len(DATA), "extra lines at the end")
