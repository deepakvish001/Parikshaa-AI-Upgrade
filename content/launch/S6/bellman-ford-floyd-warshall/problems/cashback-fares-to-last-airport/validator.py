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


n, m = ints(2, 1, 2000)
need(2 <= n <= 500, "n is out of range")
rows = [ints(3, -10**6, 10**6) for _ in range(m)]
for u, v, w in rows:
    need(1 <= u <= n and 1 <= v <= n, "airport out of range")
best = [0] * (n + 1)
for _ in range(n + 1):
    changed = False
    for u, v, w in rows:
        if best[u] + w < best[v]:
            best[v] = best[u] + w
            changed = True
    if not changed:
        break
need(not changed, "there is a round trip with a negative total")

need(AT == len(DATA), "extra lines at the end")
