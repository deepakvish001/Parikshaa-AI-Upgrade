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
if not 1 <= t <= 1000:
    fail(f"t = {t} is outside 1..1000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for q in range(1, t + 1):
    parts = lines[q].split()
    if len(parts) != 2:
        fail(f"line {q + 1}: expected 2 numbers")
    n, k = int(parts[0]), int(parts[1])
    if not 1 <= n <= 60:
        fail(f"line {q + 1}: n = {n} is outside 1..60")
    if not 1 <= k <= (1 << n) - 1:
        fail(f"line {q + 1}: k = {k} is outside 1..2^n - 1")
