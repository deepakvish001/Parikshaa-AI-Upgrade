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
if len(data) != 1 + 2 * n:
    fail(f"expected {1 + 2 * n} numbers, got {len(data)}")
seen = set()
for i in range(n):
    a, b = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    if not 1 <= a <= 10 ** 9:
        fail(f"order {i + 1}: a = {a} is outside 1..10^9")
    if not 1 <= b <= 10 ** 6:
        fail(f"order {i + 1}: b = {b} is outside 1..10^6")
    if a in seen:
        fail(f"order {i + 1}: order number {a} appears twice")
    seen.add(a)
