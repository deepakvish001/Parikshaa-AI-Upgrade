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


n = ints(1, 2, 60000)[0]
links = []
for _ in range(n):
    u, v = ints(2, 1, n)
    need(u != v, "a link joins two different stations")
    links.append((u, v))
need(len(set(links)) == n, "a link is listed twice")
incoming = [[] for _ in range(n + 1)]
for i, (u, v) in enumerate(links):
    incoming[v].append(i)
twice = [s for s in range(1, n + 1) if len(incoming[s]) > 1]
need(len(twice) <= 1 and all(len(x) <= 2 for x in incoming), "too many incoming links")
def is_tree(drop):
    out = [[] for _ in range(n + 1)]
    has = [False] * (n + 1)
    for i, (u, v) in enumerate(links):
        if i != drop:
            if has[v]:
                return False
            has[v] = True
            out[u].append(v)
    heads = [s for s in range(1, n + 1) if not has[s]]
    if len(heads) != 1:
        return False
    todo = heads[:]
    reached = 1
    while todo:
        for v in out[todo.pop()]:
            reached += 1
            todo.append(v)
    return reached == n
if twice:
    candidates = incoming[twice[0]]
else:
    mark = [0] * (n + 1)
    x = 0
    for s in range(1, n + 1):
        y = s
        while not mark[y]:
            mark[y] = s
            y = links[incoming[y][0]][0]
        if mark[y] == s:
            x = y
            break
    need(x != 0, "no loop and no station with two incoming links")
    candidates = [incoming[x][0]]
need(any(is_tree(i) for i in candidates), "no single link removal gives a branching line")

need(AT == len(DATA), "extra lines at the end")
