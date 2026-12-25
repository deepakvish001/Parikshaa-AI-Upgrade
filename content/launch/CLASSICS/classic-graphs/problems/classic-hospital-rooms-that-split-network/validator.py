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


n, m = ints(2, 0, 6 * 10**4)
need(1 <= n <= 5 * 10**4, "n is out of range")
need(n - 1 <= m, "too few corridors")
near = [[] for _ in range(n + 1)]
seen_pairs = set()
for _ in range(m):
    a, b = ints(2, 1, n)
    need(a != b, "a corridor joins two rooms")
    key = (min(a, b), max(a, b))
    need(key not in seen_pairs, "a corridor is repeated")
    seen_pairs.add(key)
    near[a].append(b)
    near[b].append(a)
reached = {1}
todo = [1]
while todo:
    u = todo.pop()
    for v in near[u]:
        if v not in reached:
            reached.add(v)
            todo.append(v)
need(len(reached) == n, "the rooms are not all connected")

need(AT == len(DATA), "extra lines at the end")
