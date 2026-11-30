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
for d in range(t):
    head = lines[1 + 2 * d].split(" ")
    if len(head) != 2:
        fail(f"day {d + 1}: the first line needs n and limit")
    n, limit = int(head[0]), int(head[1])
    if n < 1:
        fail(f"day {d + 1}: n = {n} must be at least 1")
    if not 1 <= limit <= 300:
        fail(f"day {d + 1}: limit {limit} is outside 1..300")
    total += n
    speeds = lines[2 + 2 * d].split(" ")
    if len(speeds) != n:
        fail(f"day {d + 1}: expected {n} speeds, got {len(speeds)}")
    for s in speeds:
        v = int(s)
        if not 1 <= v <= 300:
            fail(f"day {d + 1}: speed {v} is outside 1..300")
if total > 100000:
    fail(f"the sum of n is {total}, more than 100000")
