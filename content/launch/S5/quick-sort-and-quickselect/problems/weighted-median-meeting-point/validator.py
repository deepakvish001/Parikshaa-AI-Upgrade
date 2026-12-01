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
if not 1 <= n <= 40000:
    fail(f"n = {n} is outside 1..4*10^4")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for i in range(1, n + 1):
    parts = lines[i].split()
    if len(parts) != 2:
        fail(f"line {i + 1}: expected x w")
    x, w = map(int, parts)
    if not 0 <= x <= 10**9:
        fail(f"line {i + 1}: x = {x} is outside 0..10^9")
    if not 1 <= w <= 10**5:
        fail(f"line {i + 1}: w = {w} is outside 1..10^5")
