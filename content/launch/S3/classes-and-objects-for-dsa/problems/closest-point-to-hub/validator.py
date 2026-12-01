import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 3:
    fail("missing hx, hy and n")
hx, hy, n = int(data[0]), int(data[1]), int(data[2])
M = 10**9
for name, v in (("hx", hx), ("hy", hy)):
    if not -M <= v <= M:
        fail(f"{name} = {v} is outside -10^9..10^9")
if not 1 <= n <= 4 * 10**4:
    fail(f"n = {n} is outside 1..4*10^4")
if len(data) != 3 + 2 * n:
    fail(f"expected {3 + 2 * n} numbers, got {len(data)}")
for i in range(n):
    x, y = int(data[3 + 2 * i]), int(data[4 + 2 * i])
    if not (-M <= x <= M and -M <= y <= M):
        fail(f"point {i + 1}: ({x}, {y}) is outside -10^9..10^9")
