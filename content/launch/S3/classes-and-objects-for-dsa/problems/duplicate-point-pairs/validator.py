import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if len(data) != 1 + 2 * n:
    fail(f"expected {1 + 2 * n} numbers, got {len(data)}")
L = 10 ** 9
for i in range(n):
    x, y = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    if not -L <= x <= L:
        fail(f"report {i + 1}: x = {x} is outside -10^9..10^9")
    if not -L <= y <= L:
        fail(f"report {i + 1}: y = {y} is outside -10^9..10^9")
