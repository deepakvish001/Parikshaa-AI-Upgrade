import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} numbers, got {len(data)}")
for i in range(n):
    v = int(data[1 + i])
    if not 1 <= v <= 99:
        fail(f"stitch {i + 1}: colour {v} is outside 1..99")
