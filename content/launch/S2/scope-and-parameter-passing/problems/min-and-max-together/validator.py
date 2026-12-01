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
    if n < 1:
        fail(f"list {k + 1}: n = {n} is less than 1")
    total += n
    parts = lines[2 + 2 * k].split(" ")
    if len(parts) != n:
        fail(f"list {k + 1}: expected {n} numbers separated by single spaces, got {len(parts)}")
    for p in parts:
        v = int(p)
        if not -10**9 <= v <= 10**9:
            fail(f"list {k + 1}: {v} is outside -10^9..10^9")
if total > 50000:
    fail(f"the lists hold {total} numbers in all, more than 50000")
