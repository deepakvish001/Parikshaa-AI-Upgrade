import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 2:
    fail("line 1: expected r and c")
r, c = map(int, head)
if not (1 <= r <= 5 and 1 <= c <= 5):
    fail(f"r = {r}, c = {c} must be in 1..5")
rows = list(map(int, lines[1].split(" ")))
cols = list(map(int, lines[2].split(" ")))
if len(rows) != r or len(cols) != c:
    fail("wrong number of totals")
for x in rows:
    if not c <= x <= 9 * c:
        fail(f"row total {x} is outside c..9c")
for x in cols:
    if not r <= x <= 9 * r:
        fail(f"column total {x} is outside r..9r")

# The promise of the statement: at most 2 * 10^5 partial trays (filled row by row)
# in which every row and every column can still reach its total.
LIMIT = 200000
rs, cs = [0] * r, [0] * c
count = 0


def walk(cell):
    global count
    count += 1
    if count > LIMIT or cell == r * c:
        return
    i, j = divmod(cell, c)
    kr, kc = c - 1 - j, r - 1 - i
    a = max(1, rows[i] - rs[i] - 9 * kr, cols[j] - cs[j] - 9 * kc)
    b = min(9, rows[i] - rs[i] - kr, cols[j] - cs[j] - kc)
    for d in range(a, b + 1):
        rs[i] += d
        cs[j] += d
        walk(cell + 1)
        rs[i] -= d
        cs[j] -= d


walk(0)
if count > LIMIT:
    fail(f"more than {LIMIT} partial trays")
