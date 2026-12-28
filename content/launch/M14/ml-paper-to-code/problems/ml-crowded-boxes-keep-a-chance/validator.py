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


def corners(b):
    need(0 <= b[0] <= b[2] <= 2000 and 0 <= b[1] <= b[3] <= 2000, "a box inside 0 to 2000")


t = ints(1, 1, 50)[0]
for _ in range(t):
    row = line().split()
    need(len(row) == 6 and row[2] in ("hard", "linear", "gauss"), "images C method value floor q")
    images, C, q, value, floor = int(row[0]), int(row[1]), int(row[5]), float(row[3]), float(row[4])
    need(1 <= images <= 20 and 1 <= C <= 4 and 1 <= q <= 10 and 0 < value <= 1 and 0.001 <= floor <= 1, "sizes in range")
    row = [float(v) for v in line().split()]
    need(len(row) == q and all(0 < v <= 1 for v in row), "q match limits")
    total = 0
    for _ in range(images):
        n, g = ints(2, 0, 120)
        need(n >= 1 and g <= 40, "n from 1 to 120, g at most 40")
        total += g
        for _ in range(n):
            row = line().split()
            need(len(row) == 4 + C and all(0 <= float(v) <= 1 for v in row[4:]), "a box and C scores")
            corners([int(v) for v in row[:4]])
        for _ in range(g):
            row = ints(5, 0, 2000)
            need(row[0] < C, "a class number")
            corners(row[1:])
    need(total >= 1, "at least one true box")

need(AT == len(DATA), "extra lines at the end")
