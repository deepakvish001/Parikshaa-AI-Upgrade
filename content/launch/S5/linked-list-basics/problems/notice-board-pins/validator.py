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
for b in range(t):
    parts = lines[1 + 2 * b].split()
    if len(parts) != 1:
        fail(f"board {b + 1}: expected one number n")
    n = int(parts[0])
    if not 1 <= n <= 50000:
        fail(f"board {b + 1}: n = {n} is outside 1..50000")
    total += n
    a = lines[2 + 2 * b].split()
    if len(a) != n:
        fail(f"board {b + 1}: expected {n} numbers, got {len(a)}")
    for x in a:
        if not 1 <= int(x) <= 10**9:
            fail(f"board {b + 1}: notice number {x} is outside 1..10^9")
if total > 50000:
    fail(f"the sum of n is {total} > 50000")
