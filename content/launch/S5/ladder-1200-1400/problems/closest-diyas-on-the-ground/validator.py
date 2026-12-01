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
if not 2 <= n <= 40000:
    fail(f"n = {n} is outside 2..40000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for i in range(1, n + 1):
    parts = lines[i].split()
    if len(parts) != 2:
        fail(f"line {i + 1}: expected x and y")
    x, y = int(parts[0]), int(parts[1])
    if not (-10**6 <= x <= 10**6 and -10**6 <= y <= 10**6):
        fail(f"line {i + 1}: coordinates outside -10^6..10^6")
