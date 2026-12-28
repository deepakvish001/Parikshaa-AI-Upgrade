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
    b, h, w = ints(3, 1, 100)
    total += b * h * w
    row = line().split()
    need(len(row) == 3 and all(0 <= float(x) <= 1 for x in row), "3 means from 0 to 1")
    row = line().split()
    need(len(row) == 3 and all(0.05 <= float(x) <= 1 for x in row), "3 spreads from 0.05 to 1")
    for _ in range(b * h):
        ints(3 * w, 0, 255)
need(total <= 15000, "the sum of b * h * w is at most 15000")

need(AT == len(DATA), "extra lines at the end")
