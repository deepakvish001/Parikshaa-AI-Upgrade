import re
import sys
from collections import Counter


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
LO, HI = -(1 << 63), (1 << 63) - 1
data = sys.stdin.read().split()
if not data:
    fail("missing n")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
n = int(data[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if n % 3 != 1:
    fail(f"n = {n} does not leave remainder 1 when divided by 3")
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
a = [int(t) for t in data[1:]]
for i, v in enumerate(a):
    if not LO <= v <= HI:
        fail(f"a[{i + 1}] = {v} is outside the signed 64-bit range")
cnt = Counter(a)
ones = [v for v, c in cnt.items() if c == 1]
if len(ones) != 1:
    fail(f"{len(ones)} amounts appear exactly once, expected 1")
for v, c in cnt.items():
    if c not in (1, 3):
        fail(f"amount {v} appears {c} times, expected 3 (or 1 for the single slip)")
