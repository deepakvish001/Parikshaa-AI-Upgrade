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


def rows(count, width):
    got = []
    for _ in range(count):
        row = [float(x) for x in line().split()]
        need(len(row) == width and all(-100 <= x <= 100 for x in row), "a row of numbers from -100 to 100")
        got.append(row)
    return got


def largest(table, w):
    return max(max(abs(sum(x * r[c] for x, r in zip(row, w))) for c in range(len(w[0]))) for row in table)


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    b, n, d, m, e, k, v = ints(7, 0, 1500)
    need(1 <= b <= 8 and n >= 1 and 1 <= d <= 16 and e <= 16 and 1 <= k <= 16 and 1 <= v <= 16, "sizes")
    need((m == 0) == (e == 0), "m and e are 0 together")
    ints(b, 1, m or n)
    wide = e or d
    total += b * n * d + b * m * e + d * k + wide * (k + v)
    left = rows(b * n, d)
    right = rows(b * m, e) if m else left
    wq, wk = rows(d, k), rows(wide, k)
    rows(wide, v)
    need(largest(left, wq) * largest(right, wk) * k ** 0.5 <= 300, "scores from -300 to 300")
need(total <= 80000, "at most 80000 numbers")

need(AT == len(DATA), "extra lines at the end")
