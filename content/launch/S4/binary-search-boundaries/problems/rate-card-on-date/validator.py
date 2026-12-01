import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and q")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not a non-negative integer")
n, q = int(data[0]), int(data[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 1 <= q <= 200000:
    fail(f"q = {q} is outside 1..200000")
if len(data) != 2 + 2 * n + q:
    fail(f"expected {2 + 2 * n + q} tokens, got {len(data)}")
prev = 0
for i in range(n):
    d, r = int(data[2 + 2 * i]), int(data[3 + 2 * i])
    if not 1 <= d <= 10**9:
        fail(f"change {i + 1}: day {d} is outside 1..10^9")
    if d <= prev:
        fail(f"change {i + 1}: day {d} is not after day {prev}")
    if not 1 <= r <= 10**9:
        fail(f"change {i + 1}: rate {r} is outside 1..10^9")
    prev = d
for k in range(q):
    t = int(data[2 + 2 * n + k])
    if not 1 <= t <= 10**9:
        fail(f"asked day {k + 1} = {t} is outside 1..10^9")
