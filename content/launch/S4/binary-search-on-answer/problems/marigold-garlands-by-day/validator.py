import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 3:
    fail("missing n, m and k")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
n, m, k = int(data[0]), int(data[1]), int(data[2])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= m <= 1000000:
    fail(f"m = {m} is outside 1..1000000")
if not 1 <= k <= n:
    fail(f"k = {k} breaks 1 <= k <= n")
if len(data) != 3 + n:
    fail(f"expected {3 + n} tokens, got {len(data)}")
for i in range(n):
    v = int(data[3 + i])
    if not 1 <= v <= 10**9:
        fail(f"b[{i + 1}] = {v} is outside 1..10^9")
