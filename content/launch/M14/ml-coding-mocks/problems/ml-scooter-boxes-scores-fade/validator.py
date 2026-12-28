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
    need(len(head) == 5 and head[1] in ("cut", "smooth"), "n mode value floor keep")
    n, value, floor, keep = int(head[0]), float(head[2]), float(head[3]), int(head[4])
    need(1 <= n <= 3000 and 1 <= keep <= n, "n from 1 to 3000, keep from 1 to n")
    need(0.01 <= value <= 2 and 0.001 <= floor <= 1, "value or floor out of range")
    total += n
    for _ in range(n):
        row = line().split()
        need(len(row) == 5, "four corners and a score")
        x1, y1, x2, y2 = (int(v) for v in row[:4])
        need(0 <= x1 < x2 <= 1000 and 0 <= y1 < y2 <= 1000 and 0 <= float(row[4]) <= 1, "a real box and a score from 0 to 1")
need(total <= 3000, "the sum of n is at most 3000")

need(AT == len(DATA), "extra lines at the end")
