import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"(0|[1-9][0-9]*)$")
TOP = (1 << 30) - 1
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and x")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not a non-negative integer")
n, x = int(data[0]), int(data[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 0 <= x <= TOP:
    fail(f"x = {x} is outside 0..2^30 - 1")
if len(data) != 2 + n:
    fail(f"expected {2 + n} tokens, got {len(data)}")
for i in range(n):
    v = int(data[2 + i])
    if not 0 <= v <= TOP:
        fail(f"a[{i + 1}] = {v} is outside 0..2^30 - 1")
