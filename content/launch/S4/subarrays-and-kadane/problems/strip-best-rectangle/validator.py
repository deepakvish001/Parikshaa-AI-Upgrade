import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and m")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
n, m = int(data[0]), int(data[1])
if not 1 <= n <= 100:
    fail(f"n = {n} is outside 1..100")
if not 1 <= m <= 2000:
    fail(f"m = {m} is outside 1..2000")
if len(data) != 2 + n * m:
    fail(f"expected {2 + n * m} tokens, got {len(data)}")
for k in range(n * m):
    v = int(data[2 + k])
    if not -10**9 <= v <= 10**9:
        fail(f"a[{k // m + 1}][{k % m + 1}] = {v} is outside -10^9..10^9")
