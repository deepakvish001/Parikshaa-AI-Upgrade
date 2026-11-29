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
for c in range(t):
    head = lines[1 + 2 * c].split()
    if len(head) != 3:
        fail(f"wheel {c + 1}: expected n, k and a direction")
    n, k, d = int(head[0]), int(head[1]), head[2]
    if not 1 <= n <= 100000:
        fail(f"wheel {c + 1}: n = {n} is outside 1..100000")
    if not 0 <= k <= 10 ** 18:
        fail(f"wheel {c + 1}: k = {k} is outside 0..10^18")
    if d not in ("L", "R"):
        fail(f"wheel {c + 1}: direction {d!r} is not L or R")
    total += n
    if total > 200000:
        fail("the sum of n is above 200000")
    parts = lines[2 + 2 * c].split()
    if len(parts) != n:
        fail(f"wheel {c + 1}: expected {n} numbers, got {len(parts)}")
    for p in parts:
        v = int(p)
        if not 1 <= v <= 1000000000:
            fail(f"wheel {c + 1}: {v} is outside 1..10^9")
