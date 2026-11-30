import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 4:
    fail("missing n, m, k and q")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
n, m, k, q = (int(x) for x in data[:4])
if not 1 <= n <= 1000:
    fail(f"n = {n} is outside 1..1000")
if not 1 <= m <= 1000:
    fail(f"m = {m} is outside 1..1000")
if not 1 <= k <= 50000:
    fail(f"k = {k} is outside 1..50000")
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
if len(data) != 4 + 5 * k + 4 * q:
    fail(f"expected {4 + 5 * k + 4 * q} tokens, got {len(data)}")
pos = 4
for t in range(k):
    r1, c1, r2, c2, v = (int(x) for x in data[pos:pos + 5])
    pos += 5
    if not (1 <= r1 <= r2 <= n and 1 <= c1 <= c2 <= m):
        fail(f"throw {t + 1}: rectangle {r1} {c1} {r2} {c2} is not inside the wall")
    if not 1 <= v <= 100000:
        fail(f"throw {t + 1}: v = {v} is outside 1..100000")
for t in range(q):
    r1, c1, r2, c2 = (int(x) for x in data[pos:pos + 4])
    pos += 4
    if not (1 <= r1 <= r2 <= n and 1 <= c1 <= c2 <= m):
        fail(f"question {t + 1}: rectangle {r1} {c1} {r2} {c2} is not inside the wall")
