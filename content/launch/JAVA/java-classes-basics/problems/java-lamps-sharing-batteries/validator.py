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


m, n, q = ints(3, 1, 2000)
need(m <= 1000 and n <= 1000, "size")
ints(m, 1, 10**9)
for _ in range(n):
    b, d = ints(2, 1, 10**9)
    need(b <= m and d <= 100000, "lamp")
for _ in range(q):
    op, a, x = ints(3, 1, 10**9)
    need(op <= 3, "op")
    if op == 1:
        need(a <= n and x <= 100000, "shoot")
    elif op == 2:
        need(a <= n and x <= m, "plug")
    else:
        need(a <= m, "charge")

need(AT == len(DATA), "extra lines at the end")
