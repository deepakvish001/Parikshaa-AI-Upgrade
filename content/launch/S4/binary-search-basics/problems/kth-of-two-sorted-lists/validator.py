import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 3:
    fail("missing n, m and q")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
n, m, q = int(data[0]), int(data[1]), int(data[2])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= m <= 100000:
    fail(f"m = {m} is outside 1..100000")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(data) != 3 + n + m + 3 * q:
    fail(f"expected {3 + n + m + 3 * q} tokens, got {len(data)}")
A = [int(x) for x in data[3:3 + n]]
B = [int(x) for x in data[3 + n:3 + n + m]]
for name, roll in (("A", A), ("B", B)):
    for i, v in enumerate(roll):
        if not 1 <= v <= 10**9:
            fail(f"{name}[{i + 1}] = {v} is outside 1..10^9")
        if i > 0 and roll[i - 1] > v:
            fail(f"{name} is not sorted at position {i + 1}")
pos = 3 + n + m
for t in range(q):
    a, b, k = int(data[pos]), int(data[pos + 1]), int(data[pos + 2])
    pos += 3
    if not 0 <= a <= n:
        fail(f"draw {t + 1}: a = {a} is outside 0..n")
    if not 0 <= b <= m:
        fail(f"draw {t + 1}: b = {b} is outside 0..m")
    if not 1 <= k <= a + b:
        fail(f"draw {t + 1}: k = {k} is outside 1..a + b")
