import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 40000:
    fail(f"n = {n} is outside 1..40000")
if len(data) != 1 + 2 * n:
    fail(f"expected {1 + 2 * n} numbers, got {len(data)}")
for i in range(2 * n):
    t = int(data[1 + i])
    if not 1 <= t <= 2 * 10 ** 9:
        fail(f"time {i + 1} = {t} is outside 1..2 * 10^9")
