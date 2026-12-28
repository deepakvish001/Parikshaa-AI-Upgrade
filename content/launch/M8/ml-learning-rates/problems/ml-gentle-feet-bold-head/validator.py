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
work = count = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 7, "seven numbers")
    m, steps = int(row[0]), int(row[1])
    base, fade, decay, keep, cap = [float(v) for v in row[2:]]
    need(1 <= m <= 50 and 1 <= steps <= 1000, "m and steps")
    need(0 < base <= 1 and 0 < fade <= 1 and 0 <= decay <= 1 and 0 <= keep <= 0.95 and 0 < cap <= 10, "the five settings")
    need(base * cap * (1 + decay) <= 1 + 1e-9, "base * cap * (1 + decay) is at most 1")
    work += m * steps
    for _ in range(m):
        shape = [int(v) for v in line().split()]
        need(1 <= shape[0] <= 4 and len(shape) == shape[0] + 1 and min(shape) >= 1, "a shape")
        size = 1
        for v in shape[1:]:
            size *= v
        count += size
        for _ in range(2):
            row = line().split()
            need(len(row) == size and all(-100 <= float(v) <= 100 for v in row), "the entries of a layer")
need(work <= 20000 and count <= 40000, "steps and weights in all")

need(AT == len(DATA), "extra lines at the end")
