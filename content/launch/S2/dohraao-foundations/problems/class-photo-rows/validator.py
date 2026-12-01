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
    fail("line 1: expected n and k")
n, k = int(head[0]), int(head[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= k <= n:
    fail(f"k = {k} is outside 1..n")
if lines[1] != lines[1].strip() or "  " in lines[1]:
    fail("line 2: heights must be separated by single spaces")
parts = lines[1].split()
if len(parts) != n:
    fail(f"line 2: expected {n} heights, got {len(parts)}")
for p in parts:
    v = int(p)
    if not 90 <= v <= 200:
        fail(f"line 2: height {v} is outside 90..200")
