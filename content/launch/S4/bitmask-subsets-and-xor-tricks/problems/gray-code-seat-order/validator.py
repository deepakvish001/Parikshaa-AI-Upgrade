import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and q")
if not INT.match(data[0]) or not INT.match(data[1]):
    fail("n and q must be integers")
n, q = int(data[0]), int(data[1])
if not 1 <= n <= 60:
    fail(f"n = {n} is outside 1..60")
if not 1 <= q <= 30000:
    fail(f"q = {q} is outside 1..30000")
if len(data) != 2 + 2 * q:
    fail(f"expected {2 + 2 * q} tokens, got {len(data)}")
for k in range(q):
    kind, val = data[2 + 2 * k], data[3 + 2 * k]
    if kind not in ("pos", "find"):
        fail(f"query {k + 1}: kind {kind!r} is not pos or find")
    if not INT.match(val):
        fail(f"query {k + 1}: {val!r} is not a non-negative integer")
    if int(val) >= (1 << n):
        fail(f"query {k + 1}: {val} is not below 2^{n}")
