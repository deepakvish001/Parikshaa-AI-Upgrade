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
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(data) != 2 + n + 2 * q:
    fail(f"expected {2 + n + 2 * q} tokens, got {len(data)}")
a = [int(x) for x in data[2:2 + n]]
for i, v in enumerate(a):
    if not 1 <= v <= 10**9:
        fail(f"a[{i + 1}] = {v} is outside 1..10^9")
    if i > 0 and a[i - 1] >= v:
        fail(f"positions are not strictly increasing at {i + 1}")
total = 0
for t in range(q):
    x, k = int(data[2 + n + 2 * t]), int(data[3 + n + 2 * t])
    if not 1 <= x <= 10**9:
        fail(f"visitor {t + 1}: x = {x} is outside 1..10^9")
    if not 1 <= k <= n:
        fail(f"visitor {t + 1}: k = {k} is outside 1..n")
    total += k
if total > 100000:
    fail(f"the total of k is {total} > 10^5")
