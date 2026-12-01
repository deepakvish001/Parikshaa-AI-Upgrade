import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
t = int(lines[0])
if not 1 <= t <= 3:
    fail(f"t = {t} is outside 1..3")
pos = 1
for q in range(t):
    if pos >= len(lines):
        fail(f"board {q + 1}: missing header")
    parts = lines[pos].split()
    if len(parts) != 4:
        fail(f"line {pos + 1}: expected 4 numbers")
    rows, cols, sr, sc = map(int, parts)
    if not (1 <= rows <= 6 and 1 <= cols <= 6):
        fail(f"line {pos + 1}: board {rows} x {cols} is outside 1..6")
    if not (0 <= sr < rows and 0 <= sc < cols):
        fail(f"line {pos + 1}: start ({sr}, {sc}) is off the board")
    grid = lines[pos + 1:pos + 1 + rows]
    if len(grid) != rows:
        fail(f"board {q + 1}: expected {rows} rows")
    for r, row in enumerate(grid):
        if len(row) != cols or any(ch not in ".#" for ch in row):
            fail(f"line {pos + 2 + r}: expected {cols} characters of '.' and '#'")
    if grid[sr][sc] != '.':
        fail(f"board {q + 1}: the start square is blocked")
    pos += 1 + rows
if pos != len(lines):
    fail("extra lines at the end")
