import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and q")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
n, q = int(data[0]), int(data[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(data) != 2 + 2 * n + q:
    fail(f"expected {2 + 2 * n + q} tokens, got {len(data)}")
for i in range(n):
    c, r = int(data[2 + 2 * i]), int(data[3 + 2 * i])
    if not 1 <= c <= 10**9:
        fail(f"hall {i + 1}: capacity {c} is outside 1..10^9")
    if not 1 <= r <= 10**9:
        fail(f"hall {i + 1}: rent {r} is outside 1..10^9")
for j in range(q):
    g = int(data[2 + 2 * n + j])
    if not 1 <= g <= 10**9:
        fail(f"query {j + 1}: g = {g} is outside 1..10^9")
