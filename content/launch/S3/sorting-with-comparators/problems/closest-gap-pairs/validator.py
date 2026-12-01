import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 2 <= n <= 40000:
    fail(f"n = {n} is outside 2..40000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} numbers, got {len(data)}")
vals = [int(x) for x in data[1:]]
for i, v in enumerate(vals):
    if not -2 * 10 ** 9 <= v <= 2 * 10 ** 9:
        fail(f"position {i + 1} = {v} is outside -2 * 10^9..2 * 10^9")
if len(set(vals)) != n:
    fail("2 towers share a position")
