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


def table(rows, d):
    for _ in range(rows):
        row = line().split()
        need(len(row) == d and all(w == "nan" or abs(float(w)) <= 1000000000 for w in row), "a row needs d values in range")
        need(all(w == "nan" or len(w.partition(".")[2]) <= 3 for w in row), "at most 3 decimals")


for _ in range(t):
    head = line().split()
    need(len(head) == 4, "n, u, d and bar")
    n, u, d = (int(w) for w in head[:3])
    need(2 <= n <= 20000 and 1 <= u <= 20000 and 1 <= d <= 30, "n, u or d is out of range")
    need(0.5 < float(head[3]) <= 1, "bar is above 0.5 and at most 1")
    total += (n + u) * d
    table(n, d)
    ints(n, 0, 1)
    table(u, d)
need(total <= 120000, "the table is too large")

need(AT == len(DATA), "extra lines at the end")
