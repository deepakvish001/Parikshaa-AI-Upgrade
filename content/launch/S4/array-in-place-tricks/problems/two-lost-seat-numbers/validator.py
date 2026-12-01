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
if not 2 <= n <= 140000:
    fail(f"n = {n} is outside 2..140000")
if len(data) != n - 1:
    fail(f"expected {n - 1} tokens, got {len(data)}")
seen = [False] * (n + 1)
for i in range(n - 2):
    v = int(data[1 + i])
    if not 1 <= v <= n:
        fail(f"seat {i + 1} on the chart = {v} is outside 1..{n}")
    if seen[v]:
        fail(f"seat {v} is on the chart twice")
    seen[v] = True
