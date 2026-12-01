import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 10**5:
    fail(f"n = {n} is outside 1..100000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} numbers, got {len(data)}")
for i in range(n):
    h = int(data[1 + i])
    if not 1 <= h <= 10**6:
        fail(f"point {i + 1}: height {h} is outside 1..1000000")
