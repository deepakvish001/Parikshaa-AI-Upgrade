import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and B")
for tok in data:
    if not INT.match(tok):
        fail(f"token {tok!r} is not a non-negative integer")
n, B = int(data[0]), int(data[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 0 <= B <= 10**18:
    fail(f"B = {B} is outside 0..10^18")
if len(data) != 2 + n:
    fail(f"expected {2 + n} tokens, got {len(data)}")
for i in range(n):
    v = int(data[2 + i])
    if not 1 <= v <= 10**9:
        fail(f"h[{i + 1}] = {v} is outside 1..10^9")
