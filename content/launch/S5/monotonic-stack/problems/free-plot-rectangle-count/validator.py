import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected n m")
n, m = map(int, head)
if not (1 <= n and 1 <= m and n * m <= 400000):
    fail(f"need n, m >= 1 and n * m <= 4 * 10^5, got n = {n}, m = {m}")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for r in range(n):
    row = lines[1 + r]
    if len(row) != m:
        fail(f"row {r + 1}: length {len(row)}, expected {m}")
    if any(ch not in ".#" for ch in row):
        fail(f"row {r + 1}: only '.' and '#' are allowed")
