import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split()
if len(head) != 2 or lines[0] != " ".join(head):
    fail("line 1: expected n and k with one space")
n, k = int(head[0]), int(head[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= k <= 100000:
    fail(f"k = {k} is outside 1..100000")
parts = lines[1].split()
if len(parts) != n:
    fail(f"line 2: expected {n} numbers, got {len(parts)}")
if lines[1] != " ".join(parts):
    fail("line 2: numbers must be separated by single spaces")
for p in parts:
    v = int(p)
    if not 1 <= v <= 1000000:
        fail(f"line 2: {v} is outside 1..1000000")
