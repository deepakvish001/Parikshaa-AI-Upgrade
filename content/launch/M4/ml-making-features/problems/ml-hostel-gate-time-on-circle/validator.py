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
    n, gate = ints(2, 0, 15000)
    need(n >= 1 and gate <= 1439, "n at least 1, gate at most 1439")
    total += n
    for _ in range(n):
        y, mo, d, h, mi = ints(5, 0, 2100)
        need(1900 <= y and 1 <= mo <= 12 and h <= 23 and mi <= 59, "year, month, hour and minute in range")
        leap = y % 400 == 0 or (y % 4 == 0 and y % 100 != 0)
        need(1 <= d <= [31, 29 if leap else 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][mo - 1], "a real date")
need(total <= 15000, "the sum of n is at most 15000")

need(AT == len(DATA), "extra lines at the end")
