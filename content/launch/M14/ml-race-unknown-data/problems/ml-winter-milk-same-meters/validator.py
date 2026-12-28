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


t, right, miss = ints(3, 1, 100)
need(t <= 20 and 60 <= right <= 74 and 5 <= miss <= 20, "t or a bar is out of range")
old = new = 0


def numbers(row, count):
    need(len(row) == count, "expected %d numbers" % count)
    for x in row:
        need(x.lstrip("-").replace(".", "", 1).isdigit() and len(x.split(".")[-1]) == 3 and abs(float(x)) <= 1e5, "a reading is out of range")


for _ in range(t):
    seed, sort, k, d, n, m = ints(6, 1, 1000000)
    need(sort <= 4 and 2 <= k <= 5 and 2 <= d <= 5 and 30 <= n <= 8000 and 10 <= m <= 8000, "a size is out of range")
    old += n
    new += m
    count = [0] * (k + 1)
    for _ in range(n):
        row = line().split()
        numbers(row[:-1], d)
        need(row[-1].isdigit() and 1 <= int(row[-1]) <= k, "a kind is 1 to k")
        count[int(row[-1])] += 1
    need(min(count[1:]) >= 8, "every kind has at least 8 old cans")
    for _ in range(m):
        numbers(line().split(), d)
need(old <= 8000 and new <= 8000, "the sums of n and m are at most 8000")

need(AT == len(DATA), "extra lines at the end")
