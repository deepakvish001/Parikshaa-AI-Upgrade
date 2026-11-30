import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or T")
n, t = int(data[0]), int(data[1])
if not 1 <= n <= 20:
    fail(f"n = {n} is outside 1..20")
if not 1 <= t <= 2 * 10 ** 10:
    fail(f"T = {t} is outside 1..2 * 10^10")
if len(data) != 2 + n:
    fail(f"expected {2 + n} numbers, got {len(data)}")
for i in range(n):
    x = int(data[2 + i])
    if not 1 <= x <= 10 ** 9:
        fail(f"amount {i + 1} = {x} is outside 1..10^9")
