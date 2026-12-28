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


t = ints(1, 1, 50)[0]
total = work = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 5, "five numbers in the first line of a case")
    n, rounds, K, L = [int(x) for x in head[:4]]
    need(2 <= n <= 20000 and rounds >= 1 and 1 <= K <= 64 and 0 <= L <= 5 and 0.1 <= float(head[4]) <= 5, "the first line")
    total += n
    work += rounds * K
    kids = ints(n, 0, 19999)
    need(kids[0] >= 1 and sum(kids) == n - 1, "every position but 0 is the end of one move")
    depth, free = [0] * n, 1
    for u in range(n):
        need(u < free, "a position comes after the one before it")
        for c in range(free, free + kids[u]):
            depth[c] = depth[u] + 1
        free += kids[u]
    need(max(depth) <= 12, "at most 12 moves deep")
    row = line().split()
    need(len(row) == n and all(0 <= float(x) <= 1 for x in row), "n priors from 0 to 1")
    row = line().split()
    need(len(row) == n and all(-1 <= float(x) <= 1 for x in row), "n values from -1 to 1")
need(total <= 20000 and work <= 6000, "the sums over all cases")

need(AT == len(DATA), "extra lines at the end")
