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
if not 1 <= n <= 20:
    fail(f"n = {n} is outside 1..20")
if not 1 <= m <= 20:
    fail(f"m = {m} is outside 1..20")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(data) != 3 + n + q:
    fail(f"expected {3 + n + q} tokens, got {len(data)}")
for j in range(n):
    v = int(data[3 + j])
    if not 0 <= v < (1 << m):
        fail(f"s[{j}] = {v} is outside 0..2^m - 1")
for k in range(q):
    v = int(data[3 + n + k])
    if not 0 <= v < (1 << m):
        fail(f"target {k + 1} = {v} is outside 0..2^m - 1")
