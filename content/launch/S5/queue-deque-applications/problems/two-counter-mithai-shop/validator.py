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
if not 1 <= n <= 30000:
    fail(f"n = {n} is outside 1..30000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
prev = 0
for i in range(1, n + 1):
    parts = lines[i].split()
    if len(parts) != 2:
        fail(f"line {i + 1}: expected a and s")
    a, s = int(parts[0]), int(parts[1])
    if not 0 <= a <= 10**9:
        fail(f"line {i + 1}: a = {a} is outside 0..10^9")
    if not 1 <= s <= 10**9:
        fail(f"line {i + 1}: s = {s} is outside 1..10^9")
    if a < prev:
        fail(f"line {i + 1}: arrival times must not go down")
    prev = a
