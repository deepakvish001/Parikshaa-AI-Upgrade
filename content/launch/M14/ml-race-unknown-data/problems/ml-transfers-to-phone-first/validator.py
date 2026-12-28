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


t = ints(1, 1, 20)[0]
old = new = 0


def numbers(row, count):
    need(len(row) == count, "expected %d numbers" % count)
    for x in row:
        need(x.lstrip("-").replace(".", "", 1).isdigit() and abs(float(x)) <= 1e18, "a number is out of range")


for _ in range(t):
    seed, sort, d, n, m, a, b = ints(7, 1, 1000000)
    need(sort <= 4 and 3 <= d <= 8 and 40 <= n <= 9000 and 12 <= m <= 4000, "a size is out of range")
    need(4 <= a <= n // 2 and 3 <= b <= m // 2, "too few or too many bad transfers")
    old += n * d
    new += m * d
    marks = 0
    for _ in range(n):
        row = line().split()
        numbers(row[:-1], d)
        need(row[-1] in ("0", "1"), "a mark is 0 or 1")
        marks += int(row[-1])
    need(marks == a, "the number of bad transfers is not the one given")
    for _ in range(m):
        numbers(line().split(), d)
need(old <= 72000 and new <= 32000, "the sums of n d and m d are too large")

need(AT == len(DATA), "extra lines at the end")
