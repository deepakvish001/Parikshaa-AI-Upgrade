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
    row = line().split()
    need(len(row) == 5, "n d n0 eta y")
    n, d, n0 = int(row[0]), int(row[1]), int(row[2])
    eta, y = float(row[3]), float(row[4])
    need(1 <= n <= 256 and 1 <= d <= 16 and 1 <= n0 <= 256, "sizes in range")
    need(0 < eta <= 0.1 and -5 <= y <= 5, "eta and y in range")
    total += n * n + n * d
    rows = [d] + [d] * n + [n] * n + [n]
    for k in rows:
        vals = line().split()
        need(len(vals) == k and all(-5 <= float(v) <= 5 for v in vals), "a row of numbers in range")
need(total <= 70000, "the sum of n*n + n*d is at most 70000")

need(AT == len(DATA), "extra lines at the end")
