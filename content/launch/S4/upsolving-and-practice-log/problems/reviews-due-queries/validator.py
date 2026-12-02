import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing m and q")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
m, q = int(data[0]), int(data[1])
if not 1 <= m <= 50000:
    fail(f"m = {m} is outside 1..50000")
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
if len(data) != 2 + m + 2 * q:
    fail(f"expected {2 + m + 2 * q} tokens, got {len(data)}")
for i in range(m):
    v = int(data[2 + i])
    if not 1 <= v <= 10**9:
        fail(f"d[{i + 1}] = {v} is outside 1..10^9")
for k in range(q):
    l, r = int(data[2 + m + 2 * k]), int(data[3 + m + 2 * k])
    if not 1 <= l <= r <= 2 * 10**9:
        fail(f"query {k + 1}: l = {l}, r = {r} break 1 <= l <= r <= 2 * 10^9")
