import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and k")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
n, k = int(data[0]), int(data[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= k <= 10**9:
    fail(f"k = {k} is outside 1..10^9")
if len(data) != 2 + n:
    fail(f"expected {2 + n} tokens, got {len(data)}")
for i in range(n):
    x = int(data[2 + i])
    if not -10000 <= x <= 10000:
        fail(f"v[{i + 1}] = {x} is outside -10000..10000")
