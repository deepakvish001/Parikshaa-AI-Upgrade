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
rows_seen = new_seen = 0


def table(rows, cols, part):
    for _ in range(rows):
        row = [float(v) for v in line().split()]
        need(len(row) == cols and all(abs(v) <= 100 and v * part == int(v * part) for v in row), "a row of allowed numbers from -100 to 100")


for _ in range(t):
    head = line().split()
    need(len(head) == 5, "n d m rounds rate")
    n, d, m, rounds = (int(v) for v in head[:4])
    need(1 <= n <= 1000 and 1 <= m <= 1000 and 1 <= d <= 10 and 1 <= rounds <= 100 and 0.01 <= float(head[4]) <= 1, "sizes out of range")
    rows_seen += n
    new_seen += m
    table(n, d, 4)
    ints(n, -20, 20)
    table(m, d, 8)
need(rows_seen <= 1000 and new_seen <= 1000, "the sums of n and m are at most 1000")

need(AT == len(DATA), "extra lines at the end")
