import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} numbers, got {len(data)}")
for i in range(n):
    b = int(data[1 + i])
    if not -2 * 10 ** 9 <= b <= 2 * 10 ** 9:
        fail(f"balance {i + 1} = {b} is outside -2 * 10^9..2 * 10^9")
