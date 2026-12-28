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
    n, d, h, m = ints(4, 1, 14000)
    need(n <= 500 and h <= 100, "n is at most 500 and h at most 100")
    total += h * (d + m + 1) + n * (2 * d + m)
    need(total <= 100000, "the input is too large")
    for rows, cols in ((h, d), (1, h), (m, h), (n, d), (n, d), (n, m)):
        for _ in range(rows):
            row = line().split()
            need(len(row) == cols and all(-100 <= float(x) <= 100 for x in row), "a row has a wrong length or a value out of range")

need(AT == len(DATA), "extra lines at the end")
