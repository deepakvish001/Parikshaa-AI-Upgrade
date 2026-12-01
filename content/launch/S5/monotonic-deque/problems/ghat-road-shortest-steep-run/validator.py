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
    fail("line 1 must be 'n d'")
n, d = int(head[0]), int(head[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 0 <= d <= 10**9:
    fail(f"d = {d} is outside 0..10^9")
h = lines[1].split()
if len(h) != n:
    fail(f"expected {n} heights, got {len(h)}")
for v in h:
    if not 0 <= int(v) <= 1000000:
        fail(f"height {v} is outside 0..1000000")
