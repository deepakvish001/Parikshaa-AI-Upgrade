import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
for tok in data:
    if not re.fullmatch(r"-?\d+", tok):
        fail(f"token {tok!r} is not an integer")
n = int(data[0])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} numbers, got {len(data)}")
for i in range(n):
    v = int(data[1 + i])
    if not -10**9 <= v <= 10**9:
        fail(f"score {i + 1}: {v} is outside -10^9..10^9")
