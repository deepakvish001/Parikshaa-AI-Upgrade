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


def floats(count, lo, hi):
    row = line().split()
    need(len(row) == count and all(lo <= float(v) <= hi for v in row), "%d numbers from %g to %g" % (count, lo, hi))


for _ in range(t):
    row = line().split()
    need(len(row) == 4, "N C P mix")
    N, C, P = (int(v) for v in row[:3])
    need(min(N, C, P) >= 1 and 0 <= float(row[3]) <= 1, "sizes from 1, mix from 0 to 1")
    total += N * C * P
    need(total <= 24000, "the sum of N * C * P is at most 24000")
    for _ in range(N):
        row = line().split()
        need(len(row) == 2 and row[0] in ("0", "1", "2") and 0 <= float(row[1]) <= 20, "mode and strength")
        for _ in range(3):
            floats(C * P, -10, 10)

need(AT == len(DATA), "extra lines at the end")
