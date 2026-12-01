import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and q")
for tok in data:
    if not INT.match(tok):
        fail(f"token {tok!r} is not an integer")
n, q = int(data[0]), int(data[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 1 <= q <= 30000:
    fail(f"q = {q} is outside 1..30000")
if len(data) != 2 + n + 2 * q:
    fail(f"expected {2 + n + 2 * q} tokens, got {len(data)}")
for i in range(n):
    v = int(data[2 + i])
    if not 0 <= v < (1 << 30):
        fail(f"a[{i}] = {v} is outside 0..2^30 - 1")
for k in range(q):
    l, r = int(data[2 + n + 2 * k]), int(data[3 + n + 2 * k])
    if not 0 <= l <= r <= n - 1:
        fail(f"query {k + 1}: l = {l}, r = {r} break 0 <= l <= r <= n - 1")
