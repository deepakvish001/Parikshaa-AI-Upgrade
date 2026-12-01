import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and q")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
n, q = int(data[0]), int(data[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 1 <= q <= 200000:
    fail(f"q = {q} is outside 1..200000")
if len(data) != 2 + n + q:
    fail(f"expected {2 + n + q} tokens, got {len(data)}")
a = [int(v) for v in data[2:2 + n]]
for i, v in enumerate(a):
    if not 0 <= v <= 10**9:
        fail(f"score {i + 1} = {v} is outside 0..10^9")
    if i > 0 and a[i - 1] < v:
        fail(f"scores {i} and {i + 1} are not in non-increasing order")
for j in range(q):
    k = int(data[2 + n + j])
    if not 1 <= k <= n:
        fail(f"query {j + 1}: k = {k} is outside 1..n")
