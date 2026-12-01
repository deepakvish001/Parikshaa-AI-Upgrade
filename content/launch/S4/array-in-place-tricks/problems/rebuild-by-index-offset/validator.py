import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if not data:
    fail("missing n")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
n = int(data[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
seen = [False] * n
for i in range(n):
    v = int(data[1 + i])
    if not 0 <= v <= n - 1:
        fail(f"a[{i}] = {v} is outside 0..{n - 1}")
    if seen[v]:
        fail(f"seat {v} appears twice: the chart is not a permutation")
    seen[v] = True
