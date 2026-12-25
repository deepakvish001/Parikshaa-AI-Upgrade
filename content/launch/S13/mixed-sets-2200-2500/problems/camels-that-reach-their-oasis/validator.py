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


n, m = ints(2, 1, 3 * 10**4)
up = [0, 0]
if n > 1:
    up += ints(n - 1, 1)
    for v in range(2, n + 1):
        need(up[v] < v, f"the road of oasis {v} must go to a smaller number")
ints(n, 0, 10**5)
kids = [[] for _ in range(n + 1)]
for v in range(2, n + 1):
    kids[up[v]].append(v)
first, last, clock, todo = [0] * (n + 1), [0] * (n + 1), 0, [1]
while todo:
    v = todo.pop()
    if v < 0:
        last[-v] = clock
        continue
    clock += 1
    first[v] = clock
    todo.append(-v)
    todo.extend(kids[v])
for i in range(m):
    s, e, g = ints(3, 1, 10**5)
    need(s <= n and e <= n, "an oasis number is too large")
    need(first[e] <= first[s] <= last[e], f"caravan {i + 1} never passes its stop")

need(AT == len(DATA), "extra lines at the end")
