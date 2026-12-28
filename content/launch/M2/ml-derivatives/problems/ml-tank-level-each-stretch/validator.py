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
    n = ints(1, 2, 20000)[0]
    total += n
    row = [float(x) for x in line().split()]
    need(len(row) == n and all(0 <= x <= 1000000 for x in row), "n times from 0 to 1000000")
    need(all(b - a > 0.0999 for a, b in zip(row, row[1:])), "times go up by at least 0.1")
    row = line().split()
    need(len(row) == n and all(-1000 <= float(x) <= 1000 for x in row), "n levels from -1000 to 1000")
need(total <= 20000, "the sum of n is at most 20000")

need(AT == len(DATA), "extra lines at the end")
