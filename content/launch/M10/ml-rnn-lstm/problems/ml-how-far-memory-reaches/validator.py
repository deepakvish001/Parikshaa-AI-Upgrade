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


def nums(count, bound):
    row = line().split()
    need(len(row) == count, "a line has %d numbers" % count)
    need(all(abs(float(x)) <= bound for x in row), "a number is too large")


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 4, "T, d, k and floor")
    T, d, k = (int(v) for v in head[:3])
    need(1 <= T <= 3000 and 1 <= d <= 10 and 1 <= k <= 40, "a size is out of range")
    need(0.0001 <= float(head[3]) <= 100, "floor is from 0.0001 to 100")
    for _ in range(T):
        nums(d, 10)
    for _ in range(d + k + 2):
        nums(k, 10)

need(AT == len(DATA), "extra lines at the end")
