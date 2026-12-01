import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
KMAX = 15 * 10**9
data = sys.stdin.read().split()
if len(data) < 3:
    fail("missing n, m and k")
for t in data:
    if not INT.match(t) or t == "-0":
        fail(f"token {t!r} is not an integer")
n, m, k = int(data[0]), int(data[1]), int(data[2])
if not 1 <= n <= 30:
    fail(f"n = {n} is outside 1..30")
if not 1 <= m <= 5000:
    fail(f"m = {m} is outside 1..5000")
if not -KMAX <= k <= KMAX:
    fail(f"k = {k} is outside -1.5 * 10^10..1.5 * 10^10")
if len(data) != 3 + n * m:
    fail(f"expected {3 + n * m} tokens, got {len(data)}")
for i in range(n * m):
    v = int(data[3 + i])
    if not -100000 <= v <= 100000:
        fail(f"a[{i // m + 1}][{i % m + 1}] = {v} is outside -10^5..10^5")
