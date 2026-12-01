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
if not 1 <= n <= 10**9:
    fail(f"n = {n} is outside 1..10^9")
if not 1 <= m <= 10**9:
    fail(f"m = {m} is outside 1..10^9")
if not 1 <= q <= 30000:
    fail(f"q = {q} is outside 1..30000")
if len(data) != 3 + 2 * q:
    fail(f"expected {3 + 2 * q} tokens, got {len(data)}")
for k in range(q):
    r, c = int(data[3 + 2 * k]), int(data[4 + 2 * k])
    if not (1 <= r <= n and 1 <= c <= m):
        fail(f"query {k + 1}: ({r}, {c}) is not on the {n} by {m} board")
