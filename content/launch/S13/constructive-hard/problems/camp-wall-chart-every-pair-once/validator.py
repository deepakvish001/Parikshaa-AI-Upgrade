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


m = ints(1, 1, 300)[0]
adj = [set() for _ in range(m + 2)]
for _ in range(m):
    u, v = ints(2, 1, m + 1)
    need(u != v and v not in adj[u], "a line must join two different seats, once")
    adj[u].add(v)
    adj[v].add(u)
seen = {1}
todo = [1]
for v in todo:
    for u in adj[v]:
        if u not in seen:
            seen.add(u)
            todo.append(u)
need(len(seen) == m + 1, "the chart must be connected")
for v in range(1, m + 2):
    need(sum(len(adj[u]) > 1 for u in adj[v]) <= 2, "the chart must be a row with outside seats")

need(AT == len(DATA), "extra lines at the end")
