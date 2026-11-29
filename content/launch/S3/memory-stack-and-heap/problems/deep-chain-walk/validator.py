import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 10 ** 5:
    fail(f"n = {n} is outside 1..10^5")
if len(data) != n:
    fail(f"expected {n} numbers (n and n - 1 parents), got {len(data)}")
for i in range(2, n + 1):
    p = int(data[i - 1])
    if not 1 <= p < i:
        fail(f"node {i}: parent {p} is not in 1..{i - 1}")
