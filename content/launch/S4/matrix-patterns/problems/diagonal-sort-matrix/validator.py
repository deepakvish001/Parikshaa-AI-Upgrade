import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and m")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
n, m = int(data[0]), int(data[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 1 <= m <= 200000:
    fail(f"m = {m} is outside 1..200000")
if n * m > 200000:
    fail(f"n * m = {n * m} is over 200000")
if len(data) != 2 + n * m:
    fail(f"expected {2 + n * m} tokens, got {len(data)}")
for p in range(n * m):
    v = int(data[2 + p])
    if not 1 <= v <= 1000000:
        fail(f"a[{p // m + 1}][{p % m + 1}] = {v} is outside 1..1000000")
