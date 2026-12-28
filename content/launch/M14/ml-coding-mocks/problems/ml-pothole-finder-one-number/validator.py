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
all_m = all_g = 0
for _ in range(t):
    row = line().split()
    need(len(row) == 3, "m, g and line begin a case")
    m, g, bar = int(row[0]), int(row[1]), float(row[2])
    need(0 <= m <= 3000 and 0 <= g <= 15000 and 0.05 <= bar <= 1, "a size or the line is out of range")
    all_m += m
    all_g += g
    seen = {}
    for _ in range(m):
        p, x1, y1, x2, y2, hard = ints(6, 0, 2000)
        need(p <= 1000 and x1 < x2 and y1 < y2 and hard <= 1, "a real pothole is not well formed")
        seen[p] = seen.get(p, 0) + 1
        need(seen[p] <= 200, "at most 200 real potholes in one photo")
    for _ in range(g):
        row = line().split()
        need(len(row) == 6 and 0 <= float(row[1]) <= 1, "a guess has six numbers and a score from 0 to 1")
        p, x1, y1, x2, y2 = (int(row[j]) for j in (0, 2, 3, 4, 5))
        need(0 <= p <= 1000 and 0 <= x1 < x2 <= 2000 and 0 <= y1 < y2 <= 2000, "a guess is not well formed")
need(all_m <= 3000 and all_g <= 15000, "the sums of m and g are too large")

need(AT == len(DATA), "extra lines at the end")
