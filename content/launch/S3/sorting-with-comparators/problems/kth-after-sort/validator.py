import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or q")
n, q = int(data[0]), int(data[1])
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
if len(data) != 2 + n + q:
    fail(f"expected {2 + n + q} numbers, got {len(data)}")
for i in range(n):
    p = int(data[2 + i])
    if not 1 <= p <= 10 ** 9:
        fail(f"price {i + 1} = {p} is outside 1..10^9")
for i in range(q):
    k = int(data[2 + n + i])
    if not 1 <= k <= n:
        fail(f"question {i + 1}: k = {k} is outside 1..{n}")
