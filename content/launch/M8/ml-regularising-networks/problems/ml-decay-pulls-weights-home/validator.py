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
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 5, "p lr beta decay steps")
    p, lr, beta, decay, steps = int(head[0]), float(head[1]), float(head[2]), float(head[3]), int(head[4])
    need(1 <= p <= 8 and 0.001 <= lr <= 1 and 0 <= beta <= 0.95 and 0 <= decay <= 1 and 1 <= steps <= 50, "the settings")
    for _ in range(p):
        shape = [int(v) for v in line().split()]
        need(len(shape) in (2, 3) and shape[0] == len(shape) - 1 and min(shape) >= 1, "1 c or 2 r c")
        m = shape[1] if shape[0] == 1 else shape[1] * shape[2]
        total += m
        need(total <= 20000, "at most 20000 numbers")
        for _ in range(2):
            row = line().split()
            need(len(row) == m and all(-100 <= float(v) <= 100 for v in row), "the numbers of the array")

need(AT == len(DATA), "extra lines at the end")
