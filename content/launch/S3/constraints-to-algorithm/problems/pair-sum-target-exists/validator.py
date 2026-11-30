import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or T")
n, target = int(data[0]), int(data[1])
if not 2 <= n <= 2 * 10 ** 5:
    fail(f"n = {n} is outside 2..2*10^5")
if not 0 <= target <= 2 * 10 ** 6:
    fail(f"T = {target} is outside 0..2*10^6")
if len(data) != 2 + n:
    fail(f"expected {2 + n} numbers, got {len(data)}")
for i in range(n):
    x = int(data[2 + i])
    if not 0 <= x <= 10 ** 6:
        fail(f"a[{i + 1}] = {x} is outside 0..10^6")
