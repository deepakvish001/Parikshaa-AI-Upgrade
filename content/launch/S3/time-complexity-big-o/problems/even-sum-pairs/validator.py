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
if len(data) != 1 + n:
    fail(f"expected {1 + n} numbers, got {len(data)}")
for i in range(n):
    x = int(data[1 + i])
    if not 0 <= x <= 10**9:
        fail(f"a_{i + 1} = {x} is outside 0..10^9")
