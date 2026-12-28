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


def fresh(cols, enough):
    # how many of the columns bring a new direction
    done = []
    for c in cols:
        size = sum(v * v for v in c) ** 0.5
        if size == 0:
            continue
        w = list(c)
        for _ in range(2):
            for q in done:
                f = sum(a * b for a, b in zip(w, q))
                w = [a - f * b for a, b in zip(w, q)]
        rest = sum(v * v for v in w) ** 0.5
        if rest > 1e-9 * size:
            done.append([v / rest for v in w])
            if len(done) == enough:
                break
    return len(done)


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    m, n, l, p, k = ints(5, 0, 500)
    need(m >= 1 and n >= 1 and 1 <= k <= l <= min(m, n, 12) and p <= 8, "a size is out of range")
    total += m * n
    T, G = [], []
    for _ in range(m):
        row = [float(x) for x in line().split()]
        need(len(row) == n and all(-1000 <= x <= 1000 for x in row), "n numbers in range")
        T.append(row)
    for _ in range(n):
        row = [float(x) for x in line().split()]
        need(len(row) == l and all(-10 <= x <= 10 for x in row), "l random numbers")
        G.append(row)
    mixes = [[sum(a * b for a, b in zip(r, g)) for r in T] for g in zip(*G)]
    got = fresh(mixes, l)
    need(got == l or got == fresh(list(zip(*T)), l), "the mixes miss a direction of the table")
need(total <= 60000, "the sum of m times n is at most 60000")

need(AT == len(DATA), "extra lines at the end")
