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
    fail("line 1: expected rows and cols")
rows, cols = int(head[0]), int(head[1])
if not (1 <= rows <= 8 and 1 <= cols <= 8):
    fail(f"rows = {rows}, cols = {cols}: each must be in 1..8")
if rows * cols < 2:
    fail("the grid needs room for S and E")
if len(lines) != rows + 1:
    fail(f"expected {rows + 1} lines, got {len(lines)}")
count = {'.': 0, '#': 0, 'S': 0, 'E': 0}
for r in range(rows):
    row = lines[1 + r]
    if len(row) != cols or any(ch not in count for ch in row):
        fail(f"line {r + 2}: expected {cols} characters of '.', '#', 'S', 'E'")
    for ch in row:
        count[ch] += 1
if count['S'] != 1 or count['E'] != 1:
    fail("there must be exactly one S and one E")
if count['.'] + 2 > 36:
    fail(f"{count['.'] + 2} open cells, at most 36 allowed")
