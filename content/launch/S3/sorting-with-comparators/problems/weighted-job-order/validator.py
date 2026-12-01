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
for i in range(n):
    t, w = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    if not 1 <= t <= 10**9:
        fail(f"job {i + 1}: t = {t} is outside 1..10^9")
    if not 1 <= w <= 10**9:
        fail(f"job {i + 1}: w = {w} is outside 1..10^9")
