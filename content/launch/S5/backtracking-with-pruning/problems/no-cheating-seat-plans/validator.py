import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def counts(hall):
    """counts[s] = number of good seatings with s students (row-by-row table, only to check the limit)."""
    r, c = len(hall), len(hall[0])
    table = {(0, 0): 1}
    for i in range(r):
        bad = sum(1 << j for j in range(c) if hall[i][j] == "#")
        rows = [x for x in range(1 << c) if x & (x >> 1) == 0 and x & bad == 0]
        nxt = {}
        for (prev, s), ways in table.items():
            for x in rows:
                if (x << 1) & prev or (x >> 1) & prev:
                    continue
                key = (x, s + bin(x).count("1"))
                nxt[key] = nxt.get(key, 0) + ways
        table = nxt
    out = [0] * (r * c + 1)
    for (_, s), ways in table.items():
        out[s] += ways
    return out


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
if lines[0] != lines[0].strip() or not lines[0].isdigit():
    fail("line 1: expected t")
t = int(lines[0])
if not 1 <= t <= 10:
    fail(f"t = {t} is outside 1..10")
pos = 1
total = 0
for q in range(t):
    if pos >= len(lines):
        fail(f"hall {q + 1}: missing")
    head = lines[pos].split()
    if len(head) != 3 or not all(x.isdigit() for x in head):
        fail(f"hall {q + 1}: expected r c m")
    r, c, m = map(int, head)
    if not 1 <= c <= 10 or r < 1 or r * c > 30:
        fail(f"hall {q + 1}: r = {r}, c = {c} break 1 <= c <= 10, r * c <= 30")
    if not 0 <= m <= r * c:
        fail(f"hall {q + 1}: m = {m} is outside 0..r*c")
    hall = lines[pos + 1:pos + 1 + r]
    if len(hall) != r:
        fail(f"hall {q + 1}: expected {r} rows")
    for row in hall:
        if len(row) != c or any(ch not in ".#" for ch in row):
            fail(f"hall {q + 1}: bad row {row!r}")
    total += counts(hall)[m]
    pos += 1 + r
if pos != len(lines):
    fail("extra lines at the end")
if total > 10 ** 5:
    fail(f"the answers add up to {total} > 10^5")
