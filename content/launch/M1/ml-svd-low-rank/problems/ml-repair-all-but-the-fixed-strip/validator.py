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


def strengths(C):
    if len(C) > len(C[0]):
        C = [list(r) for r in zip(*C)]
    C = [list(c) for c in C]
    for _ in range(40):
        moved = False
        for p in range(len(C)):
            for q in range(p + 1, len(C)):
                x, y = C[p], C[q]
                g = sum(a * b for a, b in zip(x, y))
                a2, b2 = sum(a * a for a in x), sum(b * b for b in y)
                if a2 * b2 == 0 or g * g <= 1e-22 * a2 * b2:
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
    return sorted((sum(v * v for v in c) ** 0.5 for c in C), reverse=True)


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    m, n, p, k = ints(4, 1, 400)
    need(p < n and k <= min(m, n), "p is less than n, and k at most m and n")
    total += m * n
    w = ints(m, 1, 100)
    rows = []
    for i in range(m):
        row = [float(x) for x in line().split()]
        need(len(row) == n and all(-1000 <= x <= 1000 for x in row), "n numbers in range")
        rows.append([x * w[i] ** 0.5 for x in row])
    cols = [list(c) for c in zip(*rows)]
    base = []
    for c in cols[:p]:
        size = sum(v * v for v in c) ** 0.5
        for _ in range(2):
            for b in base:
                f = sum(x * y for x, y in zip(c, b))
                c = [x - f * y for x, y in zip(c, b)]
        rest = sum(v * v for v in c) ** 0.5
        need(rest > 1e-5 * size or rest <= 1e-10 * size, "the strip is nearly dependent")
        if rest > 1e-5 * size:
            base.append([v / rest for v in c])
    q = k - len(base)
    if q > 0 and m * n <= 600:
        left = []
        for c in cols[p:]:
            for _ in range(2):
                for b in base:
                    f = sum(x * y for x, y in zip(c, b))
                    c = [x - f * y for x, y in zip(c, b)]
            left.append(c)
        s = strengths(left)
        need(q >= len(s) or s[q - 1] < 1e-7 or s[q] < 0.96 * s[q - 1], "the best repair is not clear")
need(total <= 32000, "the sum of m times n is at most 32000")

need(AT == len(DATA), "extra lines at the end")
