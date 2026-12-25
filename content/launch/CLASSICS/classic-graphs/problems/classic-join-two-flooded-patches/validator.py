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


n, m = ints(2, 1, 300)
rows = []
for i in range(n):
    row = line()
    need(len(row) == m and set(row) <= {"L", "."}, f"row {i + 1} must be {m} characters L or .")
    rows.append(row)
left = {(r, c) for r in range(n) for c in range(m) if rows[r][c] == "L"}
patches = 0
while left:
    patches += 1
    todo = [left.pop()]
    while todo:
        r, c = todo.pop()
        for p in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if p in left:
                left.remove(p)
                todo.append(p)
need(patches == 2, f"the map must have exactly two patches, not {patches}")

need(AT == len(DATA), "extra lines at the end")
