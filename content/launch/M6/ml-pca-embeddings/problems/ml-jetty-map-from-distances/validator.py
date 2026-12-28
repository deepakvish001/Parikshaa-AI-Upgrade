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
    n = ints(1, 1, 300)[0]
    total += n * n
    rows = []
    for _ in range(n):
        row = line().split()
        need(len(row) == n and all(x.replace(".", "", 1).isdigit() and len(x.partition(".")[2]) <= 2 for x in row), "n numbers with at most 2 decimals")
        rows.append([float(x) for x in row])
        need(max(rows[-1]) <= 100, "a time is at most 100")
    need(all(rows[i][i] == 0 for i in range(n)), "zeros on the diagonal")
    need(all(rows[i][j] == rows[j][i] for i in range(n) for j in range(i)), "the table is symmetric")
need(total <= 90000, "the sum of n * n is at most 90000")

need(AT == len(DATA), "extra lines at the end")
