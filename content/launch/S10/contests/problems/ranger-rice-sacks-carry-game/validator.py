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


n, q, k = ints(3, 1, 35000)
need(k <= 20, "k too large")
if n > 1:
    p = ints(n - 1, 1, n)
    children = [[] for _ in range(n + 1)]
    for i, u in enumerate(p):
        children[u].append(i + 2)
    reached, todo = 0, [1]
    while todo:
        u = todo.pop()
        reached += 1
        todo.extend(children[u])
    need(reached == n, "not a tree with camp 1 on top")
ints(n, 0, 1000)
games = 0
for _ in range(q):
    e = [int(v) for v in line().split()]
    need((e[0] == 1 and len(e) == 3 and 0 <= e[2] <= 1000) or (e[0] == 2 and len(e) == 2), "bad event")
    need(1 <= e[1] <= n, "bad camp")
    games += e[0] == 2
need(games > 0, "no game")

need(AT == len(DATA), "extra lines at the end")
