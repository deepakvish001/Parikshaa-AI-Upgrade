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
    need(len(head) == 7, "seven numbers")
    n = int(head[0])
    x0, v0, px, pv, q, r = (float(x) for x in head[1:])
    need(1 <= n <= 20000 and abs(x0) <= 1000 and abs(v0) <= 50, "n, x0 and v0 in range")
    need(all(0.01 <= x <= 100 for x in (px, pv, q, r)), "variances from 0.01 to 100")
    total += n
    row = line().split()
    need(len(row) == n, "n readings")
    quiet = 0
    for w in row:
        quiet = quiet + 1 if w == "nan" else 0
        need(quiet <= 60, "at most 60 quiet days in a row")
        need(w == "nan" or abs(float(w)) <= 1e7, "a reading in range")
need(total <= 20000, "the sum of n is at most 20000")

need(AT == len(DATA), "extra lines at the end")
