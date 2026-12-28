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


t = ints(1, 1, 40)[0]
total = 0
for _ in range(t):
    head = line().split()
    need(len(head) == 5, "m n k steps eps")
    m, n, k, steps = map(int, head[:4])
    need(1 <= m <= 500 and 1 <= n <= 500 and 1 <= k <= 8 and 0 <= steps <= 60, "sizes in range")
    need(1e-9 <= float(head[4]) <= 1, "eps in range")
    total += m * n
    for _ in range(m):
        ints(n, 0, 20)
    for rows, cols in ((m, k), (k, n)):
        for _ in range(rows):
            row = line().split()
            need(len(row) == cols and all(0 <= float(x) <= 5 for x in row), "start values from 0 to 5")
need(total <= 200000, "the sum of m * n is at most 200000")

need(AT == len(DATA), "extra lines at the end")
