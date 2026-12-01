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
if len(lines) != 2 * t + 1:
    fail(f"expected {2 * t + 1} lines, got {len(lines)}")
total = 0
for k in range(t):
    n = int(lines[1 + 2 * k])
    if not 1 <= n <= 100000:
        fail(f"list {k + 1}: n = {n} is outside 1..100000")
    total += n
    parts = lines[2 + 2 * k].split()
    if len(parts) != n:
        fail(f"list {k + 1}: expected {n} marks, got {len(parts)}")
    for p in parts:
        v = int(p)
        if not 0 <= v <= 100:
            fail(f"list {k + 1}: mark {v} is outside 0..100")
if total > 100000:
    fail(f"the sum of n is {total}, more than 100000")
