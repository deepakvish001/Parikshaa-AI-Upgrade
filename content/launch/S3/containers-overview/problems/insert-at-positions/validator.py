import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing q")
q = int(data[0])
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
if len(data) != 1 + 2 * q:
    fail(f"expected {1 + 2 * q} numbers, got {len(data)}")
seen = set()
for i in range(1, q + 1):
    p, x = int(data[2 * i - 1]), int(data[2 * i])
    if not 1 <= p <= i:
        fail(f"arrival {i}: p = {p} is outside 1..{i}")
    if not 1 <= x <= 1000000:
        fail(f"arrival {i}: x = {x} is outside 1..1000000")
    if x in seen:
        fail(f"arrival {i}: roll number {x} appears twice")
    seen.add(x)
