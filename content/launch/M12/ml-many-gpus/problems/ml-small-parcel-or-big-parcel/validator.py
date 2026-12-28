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
    need(len(head) == 5 and head[0].isdigit() and head[1].isdigit(), "k m a B c")
    k, m = int(head[0]), int(head[1])
    a, B, c = (float(v) for v in head[2:])
    need(1 <= k <= 10000 and m >= 1, "k or m out of range")
    need(0.01 <= a <= 10 and 0.5 <= B <= 100 and 0 <= c <= 1, "a, B or c out of range")
    total += m
    row = line().split()
    need(len(row) == m and all(0 <= float(v) <= 10000 for v in row), "m sizes from 0 to 10000")
need(total <= 30000, "the sum of m is at most 30000")

need(AT == len(DATA), "extra lines at the end")
