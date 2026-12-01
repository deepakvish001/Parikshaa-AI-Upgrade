import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and d")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
n, d = int(data[0]), int(data[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 0 <= d <= 10**9:
    fail(f"d = {d} is outside 0..1000000000")
if len(data) != 2 + n:
    fail(f"expected {2 + n} tokens, got {len(data)}")
for i in range(n):
    v = int(data[2 + i])
    if not 0 <= v <= 10**9:
        fail(f"x[{i + 1}] = {v} is outside 0..1000000000")
