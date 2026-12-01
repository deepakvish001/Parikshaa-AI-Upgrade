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
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for q in range(1, n + 1):
    parts = lines[q].split()
    if len(parts) != 3:
        fail(f"line {q + 1}: expected a d p")
    a, d, p = map(int, parts)
    if not 0 <= a <= 2 * 10**9:
        fail(f"line {q + 1}: a = {a} is outside 0..2 * 10^9")
    if not 1 <= d <= 1000:
        fail(f"line {q + 1}: d = {d} is outside 1..1000")
    if not 1 <= p <= 100:
        fail(f"line {q + 1}: p = {p} is outside 1..100")
