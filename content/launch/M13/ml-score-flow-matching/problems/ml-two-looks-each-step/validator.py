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


def reals(count, lo, hi):
    row = [float(v) for v in line().split()]
    need(len(row) == count and all(lo <= v <= hi for v in row), "a row of numbers in range")
    return row


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    n, d, m = ints(3, 1, 200)
    need(d <= 10 and m <= 40, "d at most 10, m at most 40")
    total += n * d * m
    sig = reals(m + 1, 0, 20)
    need(all(a > b for a, b in zip(sig, sig[1:])), "levels fall strictly")
    for _ in range(n + d + 2 + m * n):
        reals(d, -30, 30)
need(total <= 60000, "the sum of m * n * d is at most 60000")

need(AT == len(DATA), "extra lines at the end")
