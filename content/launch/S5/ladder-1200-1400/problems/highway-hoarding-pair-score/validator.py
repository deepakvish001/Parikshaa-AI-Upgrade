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
    fail("line 1: expected n and k")
n, k = int(head[0]), int(head[1])
if not 1 <= n <= 35000:
    fail(f"n = {n} is outside 1..35000")
if not 1 <= k <= 10**9:
    fail(f"k = {k} is outside 1..10^9")
x = [int(v) for v in lines[1].split()]
h = [int(v) for v in lines[2].split()]
if len(x) != n or len(h) != n:
    fail("expected n positions and n brightness values")
for i in range(n):
    if not 0 <= x[i] <= 10**9:
        fail(f"x = {x[i]} is outside 0..10^9")
    if i > 0 and x[i] <= x[i - 1]:
        fail("positions must be strictly increasing")
    if not -10**9 <= h[i] <= 10**9:
        fail(f"h = {h[i]} is outside -10^9..10^9")
