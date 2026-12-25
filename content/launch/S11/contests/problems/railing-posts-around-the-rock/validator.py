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


n, z, k = ints(3, 0, 10**5)
need(2 <= n <= 20000, "n out of range")
need(z <= 20000, "z out of range")
p = ints(n, 0, 10**9)
need(all(a < b for a, b in zip(p, p[1:])), "the posts must be increasing")
last, rocks = 0, []
for _ in range(z):
    x, y = ints(2, 0, 10**9)
    need(last <= x < y, "stretches must be in order and not overlap")
    last = y
    rocks.append((x, y))
j = 0
for q in p:
    while j < z and rocks[j][1] <= q:
        j += 1
    need(j == z or rocks[j][0] >= q, "an old post stands inside a stretch")

need(AT == len(DATA), "extra lines at the end")
