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
cells = asks = 0
for _ in range(t):
    n, m, q, k = ints(4, 1, 4000)
    need(n <= 400 and m <= 250 and k <= 400, "sizes in range")
    rows = [ints(m, 0, 5) for _ in range(n)]
    need(any(any(row) for row in rows), "at least one rating")
    for _ in range(q):
        u, f = ints(2, 0, 399)
        need(u < n and f < m and rows[u][f] == 0, "a question names an empty cell")
    cells += n * m
    asks += q
need(cells <= 100000 and asks <= 4000, "the sums over all cases")

need(AT == len(DATA), "extra lines at the end")
