import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 3:
    fail("missing n, k and d")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
n, k, d = int(data[0]), int(data[1]), int(data[2])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 1 <= k <= n:
    fail(f"k = {k} breaks 1 <= k <= n")
if not 1 <= d <= k:
    fail(f"d = {d} breaks 1 <= d <= k")
if len(data) != 3 + n:
    fail(f"expected {3 + n} tokens, got {len(data)}")
for i in range(n):
    x = int(data[3 + i])
    if not 1 <= x <= 10**9:
        fail(f"a[{i + 1}] = {x} is outside 1..10^9")
