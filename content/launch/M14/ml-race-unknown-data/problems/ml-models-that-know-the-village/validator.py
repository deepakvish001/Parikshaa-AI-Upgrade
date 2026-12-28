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


def money(row, count):
    need(len(row) == count, "expected %d numbers" % count)
    for x in row:
        need(x.count(".") == 1 and x.lstrip("-").replace(".", "").isdigit() and len(x.split(".")[1]) == 1, "an amount has one decimal")
        need(-100 <= float(x) <= 200, "an amount is out of range")


for _ in range(t):
    seed, sort, g, k, n, m = ints(6, 1, 1000000)
    need(sort <= 4 and 8 <= g <= 60 and 4 <= k <= 12 and g <= n <= 4500 and 8 <= m <= 1800, "a size is out of range")
    old += n
    new += m
    judged = 0
    for _ in range(k):
        judged += ints(g, 0, 1).count(0) >= 6
    need(judged >= 3, "at least three models had not seen six villages")
    for _ in range(n):
        row = line().split()
        need(row[0].isdigit() and 1 <= int(row[0]) <= g, "an old village is 1 to g")
        money(row[1:], k + 1)
    for _ in range(m):
        row = line().split()
        need(row[0].isdigit() and g < int(row[0]) <= g + m, "a new village is above g")
        money(row[1:], k)
need(old <= 9000 and new <= 3600, "the sums of n and m are too large")

need(AT == len(DATA), "extra lines at the end")
