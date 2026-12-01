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
free_from = 0   # the first minute after the previous booking
for i in range(n):
    s, d = int(data[2 + 2 * i]), int(data[3 + 2 * i])
    if not 0 <= s <= 10**9:
        fail(f"booking {i + 1}: s = {s} is outside 0..10^9")
    if d < 1:
        fail(f"booking {i + 1}: d = {d} is below 1")
    if s + d - 1 > 10**9:
        fail(f"booking {i + 1} ends after minute 10^9")
    if s < free_from:
        fail(f"booking {i + 1} starts at {s}, before booking {i} is over")
    free_from = s + d
for j in range(q):
    t = int(data[2 + 2 * n + j])
    if not 0 <= t <= 10**9:
        fail(f"query {j + 1}: t = {t} is outside 0..10^9")
