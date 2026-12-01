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
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines, got {len(lines)}")
total = 0
for c in range(t):
    n = int(lines[1 + 2 * c])
    if not 1 <= n <= 100000:
        fail(f"wire {c + 1}: n = {n} is outside 1..100000")
    total += n
    v = [int(x) for x in lines[2 + 2 * c].split()]
    if len(v) != n:
        fail(f"wire {c + 1}: expected {n} room numbers")
    if any(not 0 <= x <= 1000000 for x in v):
        fail(f"wire {c + 1}: a room number is outside 0..1000000")
if total > 100000:
    fail(f"the sum of n is {total} > 100000")
