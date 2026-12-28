import math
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


def settled(rows):
    """True when one turn is clearly the best (or a map has all stones at one place, a case of its own)."""
    if all(r[:3] == rows[0][:3] for r in rows) or all(r[3:6] == rows[0][3:6] for r in rows):
        return True
    whole = sum(r[6] for r in rows)
    mid = [sum(r[6] * r[j] for r in rows) / whole for j in range(6)]
    h = [[math.fsum(r[6] * (r[3 + i] - mid[3 + i]) * (r[j] - mid[j]) for r in rows) for j in range(3)] for i in range(3)]
    most = max(abs(v) for line_ in h for v in line_)
    if most == 0:
        return False
    h = [[v / most for v in line_] for line_ in h]
    det = sum(h[0][i] * (h[1][(i + 1) % 3] * h[2][(i + 2) % 3] - h[1][(i + 2) % 3] * h[2][(i + 1) % 3]) for i in range(3))
    # the stretches of the 3 x 3 table: roots of the eigenvalues of its transpose times itself, by plane turns (Jacobi)
    g = [[sum(h[k][i] * h[k][j] for k in range(3)) for j in range(3)] for i in range(3)]
    for _ in range(30):
        for p, q in ((0, 1), (0, 2), (1, 2)):
            angle = 0.5 * math.atan2(2 * g[p][q], g[q][q] - g[p][p])
            c, s = math.cos(angle), math.sin(angle)
            for k in range(3):
                g[k][p], g[k][q] = c * g[k][p] - s * g[k][q], s * g[k][p] + c * g[k][q]
            for k in range(3):
                g[p][k], g[q][k] = c * g[p][k] - s * g[q][k], s * g[p][k] + c * g[q][k]
    big, middle, small = sorted((math.sqrt(max(0.0, g[k][k])) for k in range(3)), reverse=True)
    # without a mirror the best turn is the only one when middle + small > 0, with one when middle > small; 1 in 1000 is far above rounding
    return middle + math.copysign(small, det) > 0.001 * big


t = ints(1, 1, 60)[0]
total = 0
for _ in range(t):
    n = ints(1, 1, 12000)[0]
    total += n
    rows = []
    for _ in range(n):
        row = line().split()
        need(len(row) == 7 and all(-100 <= float(x) <= 100 for x in row[:6]), "six places from -100 to 100")
        need(1 <= int(row[6]) <= 100, "a trust from 1 to 100")
        rows.append([float(x) for x in row])
    need(settled(rows), "two different turns fit equally well, or nearly so")
need(total <= 12000, "the sum of n is at most 12000")

need(AT == len(DATA), "extra lines at the end")
