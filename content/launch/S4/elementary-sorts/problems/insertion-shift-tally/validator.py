import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 3000:
    fail(f"n = {n} is outside 1..3000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
for k in range(n):
    s = int(data[1 + k])
    if not 1 <= s <= 10**9:
        fail(f"catalogue number {k + 1} = {s} is outside 1..10^9")
