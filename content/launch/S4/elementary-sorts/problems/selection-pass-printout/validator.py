import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 2 <= n <= 200:
    fail(f"n = {n} is outside 2..200")
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
for k in range(n):
    w = int(data[1 + k])
    if not 1 <= w <= 10**6:
        fail(f"weight {k + 1} = {w} is outside 1..10^6")
