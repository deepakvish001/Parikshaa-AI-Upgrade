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


def floats(count, lo, hi):
    row = line().split()
    need(len(row) == count and all(lo <= float(v) <= hi for v in row), "%d numbers from %s to %s" % (count, lo, hi))


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 4, "B T D eps")
    B, T, D = int(head[0]), int(head[1]), int(head[2])
    need(1 <= B <= 200 and 1 <= T <= 200 and 1 <= D <= 500, "the shape is in range")
    need(0.000001 <= float(head[3]) <= 1, "eps from 0.000001 to 1")
    total += B * T * D
    floats(D, -10, 10)
    floats(D, -10, 10)
    for _ in range(B * T):
        floats(D, -1000, 1000)
need(total <= 30000, "the sum of B * T * D is at most 30000")

need(AT == len(DATA), "extra lines at the end")
