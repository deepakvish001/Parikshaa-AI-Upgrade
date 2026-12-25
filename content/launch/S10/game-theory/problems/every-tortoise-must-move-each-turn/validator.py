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


n, m, q = ints(3, 0, 50000)
need(n >= 1 and q >= 1, "n and q")
into = [0] * (n + 1)
out = [[] for _ in range(n + 1)]
for _ in range(m):
    u, v = ints(2, 1, n)
    out[u].append(v)
    into[v] += 1
order = [x for x in range(1, n + 1) if not into[x]]
for u in order:
    for v in out[u]:
        into[v] -= 1
        if not into[v]:
            order.append(v)
need(len(order) == n, "the paths have a cycle")
total = 0
for _ in range(q):
    row = [int(x) for x in line().split()]
    need(row[0] >= 1 and len(row) == row[0] + 1 and all(1 <= b <= n for b in row[1:]), "a round")
    total += row[0]
need(total <= 50000, "too many tortoises")

need(AT == len(DATA), "extra lines at the end")
