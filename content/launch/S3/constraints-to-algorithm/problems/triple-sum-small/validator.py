import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or T")
n, t = int(data[0]), int(data[1])
if not 3 <= n <= 300:
    fail(f"n = {n} is outside 3..300")
if not 0 <= t <= 3000:
    fail(f"T = {t} is outside 0..3000")
if len(data) != 2 + n:
    fail(f"expected {2 + n} numbers, got {len(data)}")
for i in range(n):
    x = int(data[2 + i])
    if not 0 <= x <= 1000:
        fail(f"price {i + 1} = {x} is outside 0..1000")
