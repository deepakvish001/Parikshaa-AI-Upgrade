import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 2000:
    fail(f"n = {n} is outside 1..2000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
for k in range(n):
    h = int(data[1 + k])
    if not 1 <= h <= 3000:
        fail(f"height {k + 1} = {h} is outside 1..3000")
