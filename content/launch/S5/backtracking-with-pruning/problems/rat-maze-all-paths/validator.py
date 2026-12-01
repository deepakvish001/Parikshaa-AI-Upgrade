import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
n = int(lines[0])
if not 2 <= n <= 7:
    fail(f"n = {n} is outside 2..7")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for r in range(n):
    row = lines[1 + r]
    if len(row) != n or any(ch not in "01" for ch in row):
        fail(f"line {r + 2}: expected {n} characters of '0' and '1'")
