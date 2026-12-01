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
    fail(f"expected {2 + n + q} tokens, got {len(data)}")
prev = 0
for k in range(n):
    v = int(data[2 + k])
    if not 1 <= v <= 10**6:
        fail(f"roll {k + 1} = {v} is outside 1..10^6")
    if v <= prev:
        fail(f"roll {k + 1} = {v} is not larger than the roll before it")
    prev = v
for k in range(q):
    v = int(data[2 + n + k])
    if not 1 <= v <= 10**6:
        fail(f"query {k + 1} = {v} is outside 1..10^6")
