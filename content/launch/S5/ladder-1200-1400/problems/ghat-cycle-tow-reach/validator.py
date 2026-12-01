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
if len(head) != 3:
    fail("line 1: expected 'n E k'")
n, E, k = int(head[0]), int(head[1]), int(head[2])
if not 1 <= n <= 10**5:
    fail(f"n = {n} is outside 1..10^5")
if not 0 <= E <= 10**12:
    fail(f"E = {E} is outside 0..10^12")
if not 0 <= k <= n:
    fail(f"k = {k} is outside 0..n")
h = lines[1].split()
if len(h) != n:
    fail(f"line 2: expected {n} heights, got {len(h)}")
for x in h:
    if not 0 <= int(x) <= 10**6:
        fail(f"height {x} is outside 0..10^6")
