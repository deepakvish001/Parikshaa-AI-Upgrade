import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
if not re.fullmatch(r"[1-9]\d*", data[0]):
    fail(f"n: {data[0]!r} is not a positive integer")
n = int(data[0])
if not 1 <= n <= 40000:
    fail(f"n = {n} is outside 1..40000")
if len(data) != 1 + 2 * n:
    fail(f"expected {1 + 2 * n} numbers, got {len(data)}")
for j in range(n):
    a, b = data[1 + 2 * j], data[2 + 2 * j]
    if not re.fullmatch(r"0|[1-9]\d*", a) or not re.fullmatch(r"0|[1-9]\d*", b):
        fail(f"request {j + 1}: {a!r} {b!r} are not integers")
    l, r = int(a), int(b)
    if not 0 <= l < r <= 10**9:
        fail(f"request {j + 1}: [{l}, {r}) breaks 0 <= l < r <= 10^9")
