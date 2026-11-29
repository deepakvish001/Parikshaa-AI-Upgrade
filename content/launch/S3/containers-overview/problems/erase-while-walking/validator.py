import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or d")
n, d = int(data[0]), int(data[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= d <= 1000000:
    fail(f"d = {d} is outside 1..10^6")
if len(data) != 2 + n:
    fail(f"expected {2 + n} numbers, got {len(data)}")
for i in range(n):
    a = int(data[2 + i])
    if not 1 <= a <= 1000000:
        fail(f"value {i + 1}: {a} is outside 1..10^6")
