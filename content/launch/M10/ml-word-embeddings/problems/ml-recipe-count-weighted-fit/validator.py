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


def floats(n, lo, hi):
    row = [float(x) for x in line().split()]
    need(len(row) == n and all(lo <= x <= hi for x in row), "%d numbers from %s to %s" % (n, lo, hi))
    return row


for _ in range(t):
    head = line().split()
    need(len(head) == 7, "seven numbers")
    R, C, d, steps = [int(x) for x in head[:4]]
    top, power, rate = [float(x) for x in head[4:]]
    need(1 <= R <= 200 and 1 <= C <= 200 and 1 <= d <= 8 and 1 <= steps <= 20, "sizes in range")
    need(1 <= top <= 1000 and 0 <= power <= 2 and 0 < rate <= 0.5, "settings in range")
    for _ in range(R):
        floats(C, 0, 100000)
    for rows in (R, C):
        for _ in range(rows):
            floats(d, -3, 3)
        floats(rows, -3, 3)

need(AT == len(DATA), "extra lines at the end")
