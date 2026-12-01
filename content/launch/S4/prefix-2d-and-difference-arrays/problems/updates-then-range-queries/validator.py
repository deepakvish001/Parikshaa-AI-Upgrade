import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 3:
    fail("missing n, m and q")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
n, m, q = int(data[0]), int(data[1]), int(data[2])
for name, v in (("n", n), ("m", m), ("q", q)):
    if not 1 <= v <= 200000:
        fail(f"{name} = {v} is outside 1..200000")
if len(data) != 3 + n + 3 * m + 2 * q:
    fail(f"expected {3 + n + 3 * m + 2 * q} tokens, got {len(data)}")
for i in range(n):
    v = int(data[3 + i])
    if not 0 <= v <= 10**9:
        fail(f"a[{i + 1}] = {v} is outside 0..10^9")
pos = 3 + n
for k in range(m):
    l, r, x = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    if not 1 <= l <= r <= n:
        fail(f"update {k + 1}: l = {l}, r = {r} break 1 <= l <= r <= n")
    if not 1 <= x <= 10000:
        fail(f"update {k + 1}: x = {x} is outside 1..10000")
for k in range(q):
    l, r = int(data[pos]), int(data[pos + 1])
    pos += 2
    if not 1 <= l <= r <= n:
        fail(f"question {k + 1}: l = {l}, r = {r} break 1 <= l <= r <= n")
