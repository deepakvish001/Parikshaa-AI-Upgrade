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
    head = lines[1 + 2 * c].split()
    if len(head) != 2:
        fail(f"visit {c + 1}: expected n and s")
    n, s = int(head[0]), int(head[1])
    if not 1 <= n <= 100000:
        fail(f"visit {c + 1}: n = {n} is outside 1..100000")
    total += n
    if not 1 <= s <= n:
        fail(f"visit {c + 1}: s = {s} is outside 1..n")
    nxt = [int(x) for x in lines[2 + 2 * c].split()]
    if len(nxt) != n:
        fail(f"visit {c + 1}: expected {n} numbers, got {len(nxt)}")
    if any(not 0 <= x <= n for x in nxt):
        fail(f"visit {c + 1}: a next value is outside 0..n")
if total > 100000:
    fail(f"the sum of n is {total} > 100000")
