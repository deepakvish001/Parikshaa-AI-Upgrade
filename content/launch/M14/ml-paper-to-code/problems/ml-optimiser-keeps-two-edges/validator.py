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


def nums(count, lo, hi):
    row = line().split()
    need(len(row) == count, "the row has the right count")
    v = [float(x) for x in row]
    need(all(lo <= x <= hi for x in v), "a number is out of range")
    return v


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    shape = [int(v) for v in line().split()]
    need(shape[0] in (1, 2, 3) and len(shape) == shape[0] + 1 and all(1 <= v <= 300 for v in shape[1:]), "a shape of 1 to 3 axes")
    size = 1
    for v in shape[1:]:
        size *= v
    row = line().split()
    need(len(row) == 5, "five settings")
    steps = int(row[0])
    cap, d, eps1, eps2 = [float(v) for v in row[1:]]
    need(1 <= steps <= 60 and 0.01 <= cap <= 1 and 0.1 <= d <= 3, "steps, cap or d")
    need(1e-30 <= eps1 <= 0.1 and 0.0001 <= eps2 <= 1, "an epsilon")
    nums(size, -100, 100)
    for _ in range(steps):
        nums(size, -1000, 1000)
    total += steps * size
need(total <= 60000, "the sum of T times the entries is at most 60000")

need(AT == len(DATA), "extra lines at the end")
