import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 4:
    fail("missing n, k, m and r")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
n, k, m, r = (int(x) for x in data[:4])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 1 <= k <= n:
    fail(f"k = {k} breaks 1 <= k <= n")
if not 1 <= m <= 10**9:
    fail(f"m = {m} is outside 1..10^9")
if not 0 <= r < m:
    fail(f"r = {r} breaks 0 <= r < m")
if len(data) != 4 + n:
    fail(f"expected {4 + n} tokens, got {len(data)}")
for i in range(n):
    v = int(data[4 + i])
    if not -10**9 <= v <= 10**9:
        fail(f"p[{i + 1}] = {v} is outside -10^9..10^9")
