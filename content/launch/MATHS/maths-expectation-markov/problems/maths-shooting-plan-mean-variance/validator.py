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


n, m = ints(2, 1, 50000)
need(2 <= n <= 20000, "n out of range")
need(1 <= m <= 50000, "m out of range")
ints(n, 0, 1000)
out = [[] for _ in range(n + 1)]
waiting = [0] * (n + 1)
seen = set()
for _ in range(m):
    a, b, w = ints(3, 1, 20000)
    need(a <= n and b <= n and a != b and w <= 100, "bad follow-up")
    need((a, b) not in seen, "the same follow-up twice")
    seen.add((a, b))
    out[a].append(b)
    waiting[b] += 1
need(not out[n], "scene n has a follow-up")
need(all(out[v] for v in range(1, n)), "a scene without a follow-up")
order = [v for v in range(1, n + 1) if waiting[v] == 0]
for v in order:
    for u in out[v]:
        waiting[u] -= 1
        if waiting[u] == 0:
            order.append(u)
need(len(order) == n, "there is a cycle")

need(AT == len(DATA), "extra lines at the end")
