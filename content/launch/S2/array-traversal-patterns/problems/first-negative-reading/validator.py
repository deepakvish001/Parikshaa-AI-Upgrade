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
        fail(f"day {k + 1}: n = {n} is outside 1..100000")
    total += n
    row = lines[2 + 2 * k]
    if row != row.strip() or "  " in row:
        fail(f"day {k + 1}: numbers must be separated by single spaces")
    parts = row.split()
    if len(parts) != n:
        fail(f"day {k + 1}: expected {n} readings, got {len(parts)}")
    for p in parts:
        v = int(p)
        if not -10000 <= v <= 10000:
            fail(f"day {k + 1}: {v} is outside -10^4..10^4")
if total > 100000:
    fail(f"sum of n = {total} is more than 10^5")
