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
if not 2 <= n <= 200000:
    fail(f"n = {n} is outside 2..200000")
if not 1 <= k or 2 * k > n:
    fail(f"k = {k} breaks 1 <= k and 2k <= n")
if len(data) != 2 + n:
    fail(f"expected {2 + n} tokens, got {len(data)}")
for i in range(n):
    x = int(data[2 + i])
    if not 0 <= x <= 10**9:
        fail(f"v[{i + 1}] = {x} is outside 0..10^9")
