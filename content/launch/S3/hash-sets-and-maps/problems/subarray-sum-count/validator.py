import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or k")
n, k = int(data[0]), int(data[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not -10**14 <= k <= 10**14:
    fail(f"k = {k} is outside -10^14..10^14")
if len(data) != 2 + n:
    fail(f"expected {2 + n} numbers, got {len(data)}")
for i in range(n):
    x = int(data[2 + i])
    if not -10**9 <= x <= 10**9:
        fail(f"day {i + 1}: {x} is outside -10^9..10^9")
