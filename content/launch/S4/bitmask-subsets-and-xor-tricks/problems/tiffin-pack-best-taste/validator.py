import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and q")
for tok in data:
    if not INT.match(tok):
        fail(f"token {tok!r} is not an integer")
n, q = int(data[0]), int(data[1])
if not 1 <= n <= 20:
    fail(f"n = {n} is outside 1..20")
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
if len(data) != 2 + 2 * n + q:
    fail(f"expected {2 + 2 * n + q} tokens, got {len(data)}")
for i in range(n):
    w, t = int(data[2 + 2 * i]), int(data[3 + 2 * i])
    if not 1 <= w <= 10**9:
        fail(f"w of dish {i} = {w} is outside 1..10^9")
    if not 1 <= t <= 10**9:
        fail(f"t of dish {i} = {t} is outside 1..10^9")
for k in range(q):
    c = int(data[2 + 2 * n + k])
    if not 0 <= c <= 2 * 10**10:
        fail(f"capacity {k + 1} = {c} is outside 0..2 * 10^10")
