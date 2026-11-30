import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split(" ")
if len(head) != 2:
    fail("line 1: expected n and m")
n, m = int(head[0]), int(head[1])
if not 1 <= n <= 100000 or not 1 <= m <= 100000:
    fail(f"n = {n} or m = {m} is outside 1..100000")
if n * m > 100000:
    fail(f"n * m = {n * m} is above 100000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for r in range(1, n + 1):
    parts = lines[r].split(" ")
    if len(parts) != m:
        fail(f"line {r + 1}: expected {m} numbers separated by single spaces, got {len(parts)}")
    for p in parts:
        v = int(p)
        if not 1 <= v <= 1000:
            fail(f"line {r + 1}: {v} is outside 1..1000")
