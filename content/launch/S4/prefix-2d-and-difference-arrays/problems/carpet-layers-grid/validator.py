import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 3:
    fail("missing n, m and k")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
n, m, k = int(data[0]), int(data[1]), int(data[2])
if not 1 <= n <= 350:
    fail(f"n = {n} is outside 1..350")
if not 1 <= m <= 350:
    fail(f"m = {m} is outside 1..350")
if not 1 <= k <= 100000:
    fail(f"k = {k} is outside 1..100000")
if len(data) != 3 + 5 * k:
    fail(f"expected {3 + 5 * k} tokens, got {len(data)}")
for t in range(k):
    r1, c1, r2, c2, v = (int(x) for x in data[3 + 5 * t:8 + 5 * t])
    if not 1 <= r1 <= r2 <= n:
        fail(f"carpet {t + 1}: r1 = {r1}, r2 = {r2} break 1 <= r1 <= r2 <= n")
    if not 1 <= c1 <= c2 <= m:
        fail(f"carpet {t + 1}: c1 = {c1}, c2 = {c2} break 1 <= c1 <= c2 <= m")
    if not 1 <= v <= 1000:
        fail(f"carpet {t + 1}: v = {v} is outside 1..1000")
