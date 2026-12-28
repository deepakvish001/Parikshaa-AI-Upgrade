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
all_n = all_p = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 3, "n, plays and c")
    n, plays, c = int(row[0]), int(row[1]), float(row[2])
    need(2 <= n <= 20000 and plays >= 1 and 0 <= c <= 3, "n, plays or c out of range")
    all_n += n
    all_p += plays
    par = ints(n, -1, n - 1)
    need(par[0] == -1 and all(0 <= par[i] < i for i in range(1, n)), "a parent comes earlier")
    kids, depth = [0] * n, [0] * n
    for i in range(1, n):
        kids[par[i]] += 1
        depth[i] = depth[par[i]] + 1
    need(max(kids) <= 30 and max(depth) <= 60, "at most 30 below one place and 60 steps deep")
    ints(n, 0, 1)
    ints(n, -1, 1)
need(all_n <= 20000 and all_p <= 20000, "the sums of n and plays are in range")

need(AT == len(DATA), "extra lines at the end")
