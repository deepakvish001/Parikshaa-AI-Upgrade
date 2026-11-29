import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 80000:
    fail(f"n = {n} is outside 1..80000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} numbers, got {len(data)}")
for i in range(n):
    x = int(data[1 + i])
    if not -10**9 <= x <= 10**9:
        fail(f"number {i + 1}: {x} is outside -10^9..10^9")
