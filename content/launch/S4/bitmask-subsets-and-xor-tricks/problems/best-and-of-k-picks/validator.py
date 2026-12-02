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
if not 2 <= n <= 50000:
    fail(f"n = {n} is outside 2..50000")
if not 2 <= k <= n:
    fail(f"k = {k} breaks 2 <= k <= n")
if len(data) != 2 + n:
    fail(f"expected {2 + n} tokens, got {len(data)}")
for i in range(n):
    v = int(data[2 + i])
    if not 0 <= v < (1 << 30):
        fail(f"a[{i + 1}] = {v} is outside 0..2^30 - 1")
