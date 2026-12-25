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


m, k = ints(2, 1, 10**5)
need(m <= 100, "too many racks")
total = 0
for i in range(m):
    row = line().split()
    size = int(row[0])
    need(size >= 1 and len(row) == size + 1, "bad rack size")
    prices = [int(x) for x in row[1:]]
    need(all(1 <= p <= 10**9 for p in prices), "price out of range")
    need(all(prices[j] <= prices[j + 1] for j in range(size - 1)), "rack not in order")
    total += size
need(total <= 60000 and k <= total, "total or k out of range")

need(AT == len(DATA), "extra lines at the end")
