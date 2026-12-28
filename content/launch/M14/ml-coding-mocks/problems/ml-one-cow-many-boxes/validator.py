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
    need(len(head) == 4, "n, floor, limit and most")
    n, floor, limit, most = int(head[0]), float(head[1]), int(head[2]), int(head[3])
    need(1 <= n <= 5000 and 0 <= floor <= 1 and 0 <= limit <= 100 and 1 <= most <= 5000, "a value of the first line is out of range")
    total += n
    for _ in range(n):
        row = line().split()
        need(len(row) == 6, "six values for a box")
        a, b, c, e = (int(z) for z in row[:4])
        need(0 <= a < c <= 10000 and 0 <= b < e <= 10000, "corners from 0 to 10000 with x1 < x2 and y1 < y2")
        need(0 <= float(row[4]) <= 1 and 0 <= int(row[5]) <= 9, "score from 0 to 1 and kind from 0 to 9")
need(total <= 5000, "the sum of n is at most 5000")

need(AT == len(DATA), "extra lines at the end")
