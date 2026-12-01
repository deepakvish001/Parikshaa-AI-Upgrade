import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and k")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not a non-negative integer")
n, k = int(data[0]), int(data[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 0 <= k <= n - 1:
    fail(f"k = {k} is outside 0..n - 1 = {n - 1}")
if len(data) != 2 + n:
    fail(f"expected {2 + n} tokens, got {len(data)}")
for i in range(n):
    v = int(data[2 + i])
    if not 1 <= v <= 10**9:
        fail(f"s[{i + 1}] = {v} is outside 1..1000000000")
