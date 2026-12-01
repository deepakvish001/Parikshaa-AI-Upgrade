import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
n = int(lines[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
a = lines[1].split()
if len(a) != n:
    fail(f"expected {n} carts, got {len(a)}")
for x in a:
    v = int(x)
    if v == 0 or not 1 <= abs(v) <= 10000:
        fail(f"cart {v}: the load must be 1..10000 with a sign")
