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
    need(len(head) == 5 and all(x.isdigit() for x in head[:4]) and 0 <= float(head[4]) <= 0.95, "four whole numbers and lam0 from 0 to 0.95")
    n, H, d, e = (int(x) for x in head[:4])
    need(1 <= n <= 500 and 1 <= H <= 4 and 1 <= d <= 4 and 1 <= e <= 4, "sizes within the limits")
    total += n * n
    for rows, cols, top in ((H, 4 * d, 1), (n, 2 * H * d, 50), (n, 2 * H * d, 50), (n, H * e, 50)):
        for _ in range(rows):
            row = line().split()
            need(len(row) == cols and all(-top <= float(x) <= top for x in row), "a row of numbers within its limits")
need(total <= 250000, "the sum of n times n is at most 250000")

need(AT == len(DATA), "extra lines at the end")
