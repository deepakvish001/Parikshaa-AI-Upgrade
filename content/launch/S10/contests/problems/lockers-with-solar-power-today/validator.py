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


n, m, q = ints(3, 0, 30000)
need(1 <= n <= 20000 and m >= n - 1 and 1 <= q <= 20000, "sizes out of range")
root = list(range(n + 1))
groups = n
for _ in range(m):
    a, b, c = ints(3, 1, 10**9)
    need(a <= n and b <= n and a != b, "bad cable")
    while root[a] != a:
        root[a] = root[root[a]]
        a = root[a]
    while root[b] != b:
        root[b] = root[root[b]]
        b = root[b]
    if a != b:
        root[a] = b
        groups -= 1
need(groups == 1, "the cables must join all lockers")
total = 0
for _ in range(q):
    values = ints(None, 1, n)
    need(values[0] == len(values) - 1 and len(set(values[1:])) == values[0], "k different lockers")
    total += values[0]
need(total <= 20000, "too many lockers in all")

need(AT == len(DATA), "extra lines at the end")
