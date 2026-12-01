import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 3:
    fail("missing n, k and t")
for tok in data:
    if not INT.match(tok):
        fail(f"token {tok!r} is not an integer")
n, k, t = int(data[0]), int(data[1]), int(data[2])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 1 <= k <= n:
    fail(f"k = {k} is outside 1..n")
if not 0 <= t <= 10**9:
    fail(f"t = {t} is outside 0..10^9")
if len(data) != 3 + n:
    fail(f"expected {3 + n} tokens, got {len(data)}")
for i in range(n):
    v = int(data[3 + i])
    if not -10**9 <= v <= 10**9:
        fail(f"a[{i + 1}] = {v} is outside -10^9..10^9")
