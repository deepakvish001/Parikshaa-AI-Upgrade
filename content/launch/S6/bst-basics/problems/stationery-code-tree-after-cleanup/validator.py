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


n = ints(1, 1, 30000)[0]
val, left, right = [0] * (n + 1), [0] * (n + 1), [0] * (n + 1)
for i in range(1, n + 1):
    val[i], left[i], right[i] = ints(3, 0, 10**9)
    need(val[i] >= 1, "a number must be at least 1")
    need(left[i] <= n and right[i] <= n, "a child must be a node")
seen = [False] * (n + 1)
seen[1] = True
todo, reached = [1], 1
while todo:
    u = todo.pop()
    for c in (left[u], right[u]):
        if c:
            need(not seen[c], "a node has two parents")
            seen[c] = True
            reached += 1
            todo.append(c)
need(reached == n, "every node must hang below node 1")
todo = [(1, 0, 10**9 + 1)]
while todo:
    u, lo, hi = todo.pop()
    need(lo < val[u] < hi, "the tree breaks the order rule")
    if left[u]:
        todo.append((left[u], lo, val[u]))
    if right[u]:
        todo.append((right[u], val[u], hi))
lo, hi = ints(2, 1, 10**9)
need(lo <= hi, "lo must not be above hi")

need(AT == len(DATA), "extra lines at the end")
