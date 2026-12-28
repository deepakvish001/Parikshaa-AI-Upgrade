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


def strengths(rows):
    if len(rows) < len(rows[0]):
        rows = [list(c) for c in zip(*rows)]
    C = [list(c) for c in zip(*rows)]
    for _ in range(40):
        moved = False
        for p in range(len(C)):
            for q in range(p + 1, len(C)):
                x, y = C[p], C[q]
                g = sum(a * b for a, b in zip(x, y))
                a2, b2 = sum(a * a for a in x), sum(b * b for b in y)
                if g * g <= 1e-20 * a2 * b2 or a2 * b2 == 0:
                    continue
                moved = True
                h = (b2 - a2) / (2 * g)
                k = (1 if h >= 0 else -1) / (abs(h) + (h * h + 1) ** 0.5)
                c = 1 / (k * k + 1) ** 0.5
                s = k * c
                C[p] = [c * a - s * b for a, b in zip(x, y)]
                C[q] = [s * a + c * b for a, b in zip(x, y)]
        if not moved:
            break
    return [sum(v * v for v in c) ** 0.5 for c in C]


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    m, n, songs = ints(3, 1, 1000)
    need(m <= 60 and n <= 60, "m and n are at most 60")
    total += m * (n + songs)
    T = []
    for _ in range(m):
        row = [float(x) for x in line().split()]
        need(len(row) == n and all(-1000 <= x <= 1000 for x in row), "n numbers in range")
        T.append(row)
    cuts = [float(x) for x in line().split()]
    need(len(cuts) == songs and all(0.001 <= c <= 0.9 for c in cuts), "a cut for every song")
    for _ in range(m):
        row = [float(x) for x in line().split()]
        need(len(row) == songs and all(-1000 <= x <= 1000 for x in row), "a wish for every song")
    s = strengths(T)
    top = max(s)
    if top > 0:
        for c in set(cuts):
            need(all(abs(v - c * top) > 0.001 * c * top for v in s), "a strength is too close to a cut")
need(total <= 65000, "the sum of m times (n + songs) is at most 65000")

need(AT == len(DATA), "extra lines at the end")
