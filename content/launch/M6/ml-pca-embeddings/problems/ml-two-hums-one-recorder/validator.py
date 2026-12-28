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
    n, m = ints(2, 1, 20000)
    need(n >= 3 and m <= 360, "n is at least 3 and m at most 360")
    total += n
    rows = []
    for _ in range(n):
        row = [float(x) for x in line().split()]
        need(len(row) == 2 and all(-10000 <= x <= 10000 for x in row), "two readings from -10000 to 10000")
        rows.append(row)
    ma, mb = sum(r[0] for r in rows) / n, sum(r[1] for r in rows) / n
    p = sum((r[0] - ma) ** 2 for r in rows)
    q = sum((r[0] - ma) * (r[1] - mb) for r in rows)
    r = sum((r[1] - mb) ** 2 for r in rows)
    need(p > 1e-7 and r > 1e-7 and q * q <= 0.9999 * p * r, "both columns vary and are not almost the same")
need(total <= 20000, "the sum of n is at most 20000")

need(AT == len(DATA), "extra lines at the end")
