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


n, m = ints(2, 0, 50000)
need(n >= 2, "n too small")
s = line()
need(len(s) == n and set(s) <= {"0", "1"}, "bad string")
graph = [[] for _ in range(n + 1)]
waiting = [0] * (n + 1)
seen = set()
for _ in range(m):
    a, b = ints(2, 1, n)
    need((a, b) not in seen, "repeated belt")
    seen.add((a, b))
    graph[a].append(b)
    waiting[b] += 1
order = [v for v in range(1, n + 1) if waiting[v] == 0]
for u in order:
    for v in graph[u]:
        waiting[v] -= 1
        if waiting[v] == 0:
            order.append(v)
need(len(order) == n, "the belts have a loop")

need(AT == len(DATA), "extra lines at the end")
