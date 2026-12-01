import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 1000:
    fail(f"n = {n} is outside 1..1000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} numbers, got {len(data)}")
for i in range(n):
    x = int(data[1 + i])
    if not -2 * 10**9 <= x <= 2 * 10**9:
        fail(f"entry {i + 1}: {x} is outside -2 * 10^9..2 * 10^9")
