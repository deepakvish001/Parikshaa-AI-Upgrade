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
    m, n = ints(2, 1, 15000)
    need(n <= 6 and n <= m, "n is at most 6 and at most m")
    total += m * n
    rows = []
    for _ in range(m):
        row = [float(x) for x in line().split()]
        need(len(row) == n + 1 and all(-1000 <= x <= 1000 for x in row[:n]) and abs(row[n]) <= 10000, "n numbers and a height in range")
        rows.append(row[:n])
    done = []
    for c in zip(*rows):
        size = sum(v * v for v in c) ** 0.5
        w = list(c)
        for _ in range(2):
            for q in done:
                f = sum(a * b for a, b in zip(w, q))
                w = [a - f * b for a, b in zip(w, q)]
        rest = sum(v * v for v in w) ** 0.5
        need(rest > 1e-4 * size, "all marks together must fix the weights")
        done.append([v / rest for v in w])
    for r in zip(*done):
        free = 1 - sum(v * v for v in r)
        need(free < 1e-10 or free > 1e-5, "a mark is nearly alone")
need(total <= 45000, "the sum of m times n is at most 45000")

need(AT == len(DATA), "extra lines at the end")
