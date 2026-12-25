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


n, m = ints(2, 0, 5 * 10**4)
need(1 <= n <= 10**4, "n out of range")
root = list(range(n + 1))
seen = set()
for _ in range(m):
    a, b = ints(2, 1, n)
    need(a != b and (min(a, b), max(a, b)) not in seen, "bad friendship")
    seen.add((min(a, b), max(a, b)))
    for_x, for_y = a, b
    while root[for_x] != for_x:
        root[for_x] = root[root[for_x]]
        for_x = root[for_x]
    while root[for_y] != for_y:
        root[for_y] = root[root[for_y]]
        for_y = root[for_y]
    root[for_x] = for_y
roots = 0
for i in range(1, n + 1):
    roots += root[i] == i
need(roots == 1, "the web must be connected")

need(AT == len(DATA), "extra lines at the end")
