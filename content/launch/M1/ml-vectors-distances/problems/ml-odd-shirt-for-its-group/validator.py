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
    n, g, d = ints(3, 1, 20000)
    need(g <= 20 and d <= 40, "g is at most 20 and d at most 40")
    total += n * d
    for _ in range(g):
        row = line().split()
        need(len(row) == d and all(0 <= float(v) <= 200 for v in row), "d measures from 0 to 200")
    m = []
    for _ in range(d):
        row = [round(float(v) * 100) for v in line().split()]
        need(len(row) == d, "d numbers in a row of m")
        m.append(row)
    for i in range(d):
        need(all(m[i][j] == m[j][i] for j in range(d)), "m is the same when it is turned over")
        need(m[i][i] <= 10000 and m[i][i] > sum(abs(m[i][j]) for j in range(d) if j != i), "the diagonal of m is the largest")
    for _ in range(n):
        row = line().split()
        need(len(row) == d + 1 and row[0].isdigit() and int(row[0]) < g, "a size from 0 to g - 1 and d measures")
        need(all(0 <= float(v) <= 200 for v in row[1:]), "a measure from 0 to 200")
need(total <= 100000, "the sum of n * d is at most 100000")

need(AT == len(DATA), "extra lines at the end")
