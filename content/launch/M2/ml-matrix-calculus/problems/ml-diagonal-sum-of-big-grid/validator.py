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
    m, n, p = ints(3, 1, 20000)
    need(n <= 60 and p <= 60, "n and p are at most 60")
    total += n * (2 * m + p) + p * p
    for rows, cols in ((m, n), (n, p), (p, p), (n, m)):
        for _ in range(rows):
            row = line().split()
            need(len(row) == cols and all(-10 <= float(x) <= 10 for x in row), "a row has a wrong length or a value out of range")
need(total <= 100000, "the input is too large")

need(AT == len(DATA), "extra lines at the end")
