import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if len(data) != 1 + 2 * n:
    fail(f"expected {1 + 2 * n} numbers, got {len(data)}")
L = 10 ** 9
for i in range(n):
    a, b = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    if not 0 <= a <= L:
        fail(f"tanker {i + 1}: a = {a} is outside 0..10^9")
    if not 1 <= b <= L:
        fail(f"tanker {i + 1}: b = {b} is outside 1..10^9")
