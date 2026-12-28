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
days = size = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 7, "T shift top cap kind N D")
    T, kind, N, D = int(row[0]), int(row[4]), int(row[5]), int(row[6])
    need(1 <= T <= 100000 and 0 <= float(row[1]) <= 0.1 and 0.01 <= float(row[2]) <= 0.999, "the schedule")
    need(0.1 <= float(row[3]) <= 100 and 0 <= kind <= 2 and N >= 1 and D >= 1, "cap, kind, N, D")
    days += T
    size += N * D
    need(days <= 200000 and size <= 40000, "the sums over all cases")
    ints(N, 1, T)
    for _ in range(2 * N):
        vals = line().split()
        need(len(vals) == D and all(-10 <= float(v) <= 10 for v in vals), "D numbers from -10 to 10")

need(AT == len(DATA), "extra lines at the end")
