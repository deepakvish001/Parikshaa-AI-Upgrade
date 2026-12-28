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
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 2 and head[0].isdigit() and 1 <= int(head[0]) <= 5000, "n from 1 to 5000 and rate")
    need(0.001 <= float(head[1]) <= 0.05, "rate from 0.001 to 0.05")
    n = int(head[0])
    total += n
    start = line().split()
    need(len(start) == 4 and all(-3 <= float(v) <= 3 for v in start), "four starting values")
    ints(4, 0, 5000)
    for _ in range(n):
        row = line().split()
        need(len(row) == 2 and all(-3 <= float(v) <= 3 for v in row), "x and y")
need(total <= 5000, "the sum of n is at most 5000")

need(AT == len(DATA), "extra lines at the end")
