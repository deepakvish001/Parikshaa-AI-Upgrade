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
    fail("line 1 must be 'n k'")
n, k = int(head[0]), int(head[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= k <= 100000:
    fail(f"k = {k} is outside 1..100000")
c = lines[1].split()
if len(c) != n:
    fail(f"expected {n} prices, got {len(c)}")
for v in c:
    if not 1 <= int(v) <= 100000:
        fail(f"price {v} is outside 1..100000")
