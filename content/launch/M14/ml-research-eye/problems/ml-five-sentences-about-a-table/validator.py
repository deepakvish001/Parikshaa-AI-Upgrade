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
asked = 0
for _ in range(t):
    r, c, q = ints(3, 1, 20000)
    need(2 <= r <= 200 and c <= 10, "table size")
    asked += q
    need(asked <= 20000, "the sum of q is at most 20000")
    places = ints(c, 0, 2)
    for _ in range(r):
        row = line().split()
        need(len(row) == c, "c values in a row")
        for v, d in zip(row, places):
            need(v.replace(".", "", 1).isdigit() and len(v.partition(".")[2]) == d and 0 <= float(v) <= 100, "a value from 0 to 100 with its decimals")
    for _ in range(q):
        row = line().split()
        need(len(row) == 5 and all(v.isdigit() for v in row[1:4]) and row[4].replace(".", "", 1).isdigit(), "kind, j, a, b, x")
        k, j, a, b, x = row[0], int(row[1]), int(row[2]), int(row[3]), float(row[4])
        need(k in ("points", "better", "cut", "fewer", "mean", "wins", "best"), "a known kind")
        need(j < c and a < r and b < r and len(row[4].partition(".")[2]) <= 2, "indices and decimals")
        need(b == 0 if k == "best" else a != b, "two different models")
        need(j == 0 or k not in ("mean", "wins"), "an unused j is 0")
        if k in ("points", "cut", "mean"):
            need(x <= 100, "x is at most 100")
        elif k == "better":
            need(x <= 1000, "x is at most 1000")
        elif k == "fewer":
            need(1 <= x <= 1000, "x is from 1 to 1000")
        elif k == "wins":
            need(row[4].isdigit() and 1 <= x <= c, "x is from 1 to c")
        else:
            need(x == 0, "best has x = 0")

need(AT == len(DATA), "extra lines at the end")
