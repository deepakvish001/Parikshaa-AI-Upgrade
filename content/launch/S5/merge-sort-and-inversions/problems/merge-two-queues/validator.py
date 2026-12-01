import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected n and m")
n, m = int(head[0]), int(head[1])
if not 1 <= n <= 50000 or not 1 <= m <= 50000:
    fail(f"n = {n}, m = {m}: each must be in 1..50000")
for name, line, size in (("A", lines[1], n), ("B", lines[2], m)):
    parts = line.split()
    if len(parts) != size:
        fail(f"queue {name}: expected {size} heights, got {len(parts)}")
    h = [int(x) for x in parts]
    for k, x in enumerate(h):
        if not 100 <= x <= 200:
            fail(f"queue {name}: height {x} at place {k + 1} is outside 100..200")
        if k > 0 and h[k - 1] > x:
            fail(f"queue {name}: not sorted at place {k + 1}")
