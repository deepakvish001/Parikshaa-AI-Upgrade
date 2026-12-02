import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if not data:
    fail("missing n")
for t in data:
    if not INT.match(t):
        fail(f"token {t[:30]!r} is not a non-negative integer without leading zeros")
n = int(data[0])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
for i in range(n):
    if len(data[1 + i]) > 19:
        fail(f"a[{i + 1}] is too long")
    v = int(data[1 + i])
    if not 1 <= v <= 10**18:
        fail(f"a[{i + 1}] = {v} is outside 1..10^18")
