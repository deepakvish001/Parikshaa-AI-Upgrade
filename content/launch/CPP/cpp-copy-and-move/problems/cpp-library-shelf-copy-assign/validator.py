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


m, q = ints(2, 1)
need(m <= 8 and q <= 5000, "m or q is too large")
for _ in range(m):
    a = list(map(int, line().split()))
    need(a and 1 <= a[0] <= 50 and len(a) == a[0] + 1, "bad shelf")
    need(all(0 <= x <= 100000 for x in a[1:]), "book out of range")
for _ in range(q):
    a = list(map(int, line().split()))
    need(a and a[0] in (1, 2, 3, 4) and len(a) == {1: 3, 2: 4, 3: 5, 4: 4}[a[0]], "bad command")
    shelves = a[1:{1: 3, 2: 4, 3: 3, 4: 2}[a[0]]]
    need(all(1 <= x <= m for x in shelves), "no such shelf")
    if a[0] >= 3:
        need(0 <= a[-2] <= 1000 and 0 <= a[-1] <= 100000, "p or v out of range")

need(AT == len(DATA), "extra lines at the end")
