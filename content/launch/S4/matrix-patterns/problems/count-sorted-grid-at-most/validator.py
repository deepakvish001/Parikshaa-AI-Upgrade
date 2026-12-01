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
if not 1 <= n <= 500:
    fail(f"n = {n} is outside 1..500")
if not 1 <= m <= 500:
    fail(f"m = {m} is outside 1..500")
if not 1 <= q <= 20000:
    fail(f"q = {q} is outside 1..20000")
if len(data) != 3 + n * m + q:
    fail(f"expected {3 + n * m + q} tokens, got {len(data)}")
g = [[int(x) for x in data[3 + i * m:3 + (i + 1) * m]] for i in range(n)]
for i in range(n):
    for j in range(m):
        v = g[i][j]
        if not 0 <= v <= 10**9:
            fail(f"g[{i + 1}][{j + 1}] = {v} is outside 0..10^9")
        if j and g[i][j - 1] > v:
            fail(f"row {i + 1} goes down at column {j + 1}")
        if i and g[i - 1][j] > v:
            fail(f"column {j + 1} goes down at row {i + 1}")
for k in range(q):
    x = int(data[3 + n * m + k])
    if not 0 <= x <= 10**9:
        fail(f"budget {k + 1} = {x} is outside 0..10^9")
