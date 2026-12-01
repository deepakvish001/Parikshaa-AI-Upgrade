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
    fail("line 1: expected r and c")
r, c = int(head[0]), int(head[1])
if not 1 <= r <= 500 or not 1 <= c <= 500:
    fail(f"r = {r}, c = {c}: both must be in 1..500")
if len(lines) != r + 1:
    fail(f"expected {r + 1} lines, got {len(lines)}")
for i in range(1, r + 1):
    row = lines[i]
    if len(row) != c:
        fail(f"line {i + 1}: expected {c} characters, got {len(row)}")
    if any(ch not in ".S" for ch in row):
        fail(f"line {i + 1}: only '.' and 'S' are allowed")
