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


n, m = ints(2, 0, 200)
need(1 <= n <= 18, "n")
need(m <= n * (n - 1) // 2, "m")
cap = ints(7, 0, 10**9)
need(max(cap) > 0, "all days empty")
ints(n, 1, max(cap))
left = [0] * (n + 1)
seen = set()
for _ in range(m):
    a, b = ints(2, 1, n)
    need(a != b and (a, b) not in seen, "pair")
    seen.add((a, b))
for _ in range(n):
    free = [v for v in range(1, n + 1) if left[v] == 0 and all(b != v or left[a] == 1 for a, b in seen)]
    need(free, "cycle")
    left[free[0]] = 1

need(AT == len(DATA), "extra lines at the end")
