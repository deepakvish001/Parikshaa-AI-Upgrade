import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 4:
    fail("missing n, m, k and t")
for x in data:
    if not INT.match(x):
        fail(f"token {x!r} is not an integer")
n, m, k, t = int(data[0]), int(data[1]), int(data[2]), int(data[3])
if not 1 <= n <= 1000:
    fail(f"n = {n} is outside 1..1000")
if not 1 <= m <= 1000:
    fail(f"m = {m} is outside 1..1000")
if not 1 <= k <= 100000:
    fail(f"k = {k} is outside 1..100000")
if not 0 <= t <= k:
    fail(f"t = {t} is outside 0..k")
if len(data) != 4 + 4 * k:
    fail(f"expected {4 + 4 * k} tokens, got {len(data)}")
for s in range(k):
    r1, c1, r2, c2 = (int(x) for x in data[4 + 4 * s:8 + 4 * s])
    if not 1 <= r1 <= r2 <= n:
        fail(f"sheet {s + 1}: r1 = {r1}, r2 = {r2} break 1 <= r1 <= r2 <= n")
    if not 1 <= c1 <= c2 <= m:
        fail(f"sheet {s + 1}: c1 = {c1}, c2 = {c2} break 1 <= c1 <= c2 <= m")
