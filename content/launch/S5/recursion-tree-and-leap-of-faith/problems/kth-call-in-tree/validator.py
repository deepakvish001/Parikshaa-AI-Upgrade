import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


size = [1, 1]
for m in range(2, 86):
    size.append(1 + size[m - 1] + size[m - 2])

lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for q in range(1, t + 1):
    parts = lines[q].split()
    if len(parts) != 2:
        fail(f"line {q + 1}: expected 2 numbers")
    n, k = int(parts[0]), int(parts[1])
    if not 0 <= n <= 85:
        fail(f"line {q + 1}: n = {n} is outside 0..85")
    if not 1 <= k <= size[n]:
        fail(f"line {q + 1}: k = {k} is outside 1..{size[n]}")
