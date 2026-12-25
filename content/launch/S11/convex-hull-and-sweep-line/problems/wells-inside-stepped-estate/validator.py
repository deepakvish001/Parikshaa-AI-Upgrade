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


n, q = ints(2, 1, 20000)
need(n >= 4 and n % 2 == 0, "n must be even and at least 4")
poly = [tuple(ints(2, -10**9, 10**9)) for _ in range(n)]
for i in range(n):
    a, b, c = poly[i - 2], poly[i - 1], poly[i]
    need((a[0] == b[0]) != (a[1] == b[1]), "a wall piece must be east-west or north-south and not empty")
    need((a[0] == b[0]) != (b[0] == c[0]), "wall pieces must take turns")
need(len(set(poly)) == n, "a post is repeated")
for _ in range(q):
    ints(2, -10**9, 10**9)

need(AT == len(DATA), "extra lines at the end")
