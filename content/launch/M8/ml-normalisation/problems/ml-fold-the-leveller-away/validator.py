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


t = ints(1, 1, 40)[0]
total = 0


def numbers(n, lo, hi):
    row = [float(v) for v in line().split()]
    need(len(row) == n and all(lo <= v <= hi for v in row), "a row of numbers")


for _ in range(t):
    head = line().split()
    need(len(head) == 8, "eight numbers in the head")
    cin, cout, g, h, w, b, f = (int(v) for v in head[:7])
    need(1 <= cin <= 512 and 1 <= cout <= 512 and g >= 1 and cin % g == 0 and cout % g == 0, "channels and groups")
    need(1 <= h <= 7 and 1 <= w <= 7 and b in (0, 1) and f in (0, 1), "window and flags")
    need(0.00001 <= float(head[7]) <= 0.1, "eps from 0.00001 to 0.1")
    size = cin // g * h * w
    total += cout * size
    for _ in range(cout):
        numbers(size, -100, 100)
    if b:
        numbers(cout, -100, 100)
    for c in ([cin] if f else []) + [cout]:
        numbers(c, -100, 100)
        numbers(c, 0, 100)
        numbers(c, -100, 100)
        numbers(c, -100, 100)
    for _ in range(cin):
        numbers(h * w, -100, 100)
need(total <= 40000, "at most 40000 weights")

need(AT == len(DATA), "extra lines at the end")
