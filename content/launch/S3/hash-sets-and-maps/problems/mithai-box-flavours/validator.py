import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or k")
n, k = int(data[0]), int(data[1])
if not 1 <= n <= 80000:
    fail(f"n = {n} is outside 1..80000")
if not 1 <= k <= n:
    fail(f"k = {k} is outside 1..{n}")
if len(data) != 2 + n:
    fail(f"expected {2 + n} numbers, got {len(data)}")
for i in range(n):
    c = int(data[2 + i])
    if not 1 <= c <= 10 ** 9:
        fail(f"code {i + 1} = {c} is outside 1..10^9")
