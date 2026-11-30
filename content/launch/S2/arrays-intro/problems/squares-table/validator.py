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
if len(head) != 2:
    fail("line 1: expected n and q")
n, q = int(head[0]), int(head[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
parts = lines[1].split()
if len(parts) != q:
    fail(f"line 2: expected {q} numbers, got {len(parts)}")
for p in parts:
    k = int(p)
    if not 1 <= k <= n:
        fail(f"line 2: k = {k} is outside 1..{n}")
