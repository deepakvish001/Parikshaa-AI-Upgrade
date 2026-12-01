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
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= q <= 200000:
    fail(f"q = {q} is outside 1..200000")
if len(data) != 2 + n + q:
    fail(f"expected {2 + n + q} tokens, got {len(data)}")
h = [int(x) for x in data[2:2 + n]]
for i, v in enumerate(h):
    if not 1 <= v <= 10**9:
        fail(f"h[{i + 1}] = {v} is outside 1..10^9")
i = 0
while i + 1 < n and h[i] < h[i + 1]:
    i += 1
while i + 1 < n and h[i] > h[i + 1]:
    i += 1
if i != n - 1:
    fail(f"the heights are not strictly rising then strictly falling (breaks after board {i + 1})")
for k in range(q):
    x = int(data[2 + n + k])
    if not 1 <= x <= 10**9:
        fail(f"asked height {k + 1} = {x} is outside 1..10^9")
