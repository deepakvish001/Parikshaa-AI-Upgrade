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
    need(len(row) == 4, "P, m, n, cap")
    p, m, n, cap = int(row[0]), int(row[1]), int(row[2]), float(row[3])
    need(2 <= p <= 20 and p <= m <= 500 and 1 <= n <= 60000 and 1 <= cap <= 100, "sizes in range")
    total += n
    ints(p - 1, 0, 100000)
    ints(p - 1, 0, 100000)
    ints(n, 0, m - 1)
    ints(n, 1, p)
    ints(n, 0, 1)
need(total <= 60000, "the sum of n is at most 60000")

need(AT == len(DATA), "extra lines at the end")
