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
    fail("line 1: expected 'n d'")
n, d = int(head[0]), int(head[1])
if not 1 <= n <= 10**5:
    fail(f"n = {n} is outside 1..10^5")
if not 0 <= d <= 1000:
    fail(f"d = {d} is outside 0..1000")
v = lines[1].split()
if len(v) != n:
    fail(f"expected {n} readings, got {len(v)}")
for x in v:
    if not 0 <= int(x) <= 1000:
        fail(f"reading {x} is outside 0..1000")
