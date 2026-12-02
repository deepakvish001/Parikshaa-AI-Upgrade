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
    if not INT.match(t) or len(t) > 13:
        fail(f"token {t[:30]!r} is not a non-negative integer of at most 13 digits without leading zeros")
n, k = int(data[0]), int(data[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 0 <= k <= 2 * 10**12:
    fail(f"k = {k} is outside 0..2 * 10^12")
if len(data) != 2 + n:
    fail(f"expected {2 + n} tokens, got {len(data)}")
for i in range(n):
    v = int(data[2 + i])
    if not 0 <= v <= 10**12:
        fail(f"a[{i + 1}] = {v} is outside 0..10^12")
