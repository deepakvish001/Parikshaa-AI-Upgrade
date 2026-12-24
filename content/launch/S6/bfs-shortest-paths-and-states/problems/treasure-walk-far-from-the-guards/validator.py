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


r, c, s = ints(3, 0, 10**5)
need(1 <= r <= 300 and 1 <= c <= 300, "bad size")
rows = []
for _ in range(r):
    row = line()
    need(len(row) == c and all(ch in ".#G" for ch in row), "bad row")
    rows.append(row)
need(any("G" in row for row in rows), "no guard post")
need(rows[0][0] != "#" and rows[r - 1][c - 1] != "#", "a corner is a wall")

need(AT == len(DATA), "extra lines at the end")
