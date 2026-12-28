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


t = ints(1, 1, 60)[0]
cells = steps = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 4, "V width longest alpha")
    V, width, longest, alpha = int(head[0]), int(head[1]), int(head[2]), float(head[3])
    need(1 <= V <= 300 and 1 <= width <= 50 and 1 <= longest <= 1200 and 0 <= alpha <= 2, "V, width, longest and alpha in their ranges")
    cells += V * V
    steps += longest
    for _ in range(V):
        row = [float(x) for x in line().split()]
        need(len(row) == V and all(-50 <= x <= 0 and x * 4 == int(x * 4) for x in row), "V multiples of 0.25 from -50 to 0")
need(cells <= 90000 and steps <= 1200, "the sums of V * V and longest")

need(AT == len(DATA), "extra lines at the end")
