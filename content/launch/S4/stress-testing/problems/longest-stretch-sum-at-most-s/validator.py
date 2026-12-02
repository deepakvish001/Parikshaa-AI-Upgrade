import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and S")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
n, S = int(data[0]), int(data[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not -10**15 <= S <= 10**15:
    fail(f"S = {S} is outside -10^15..10^15")
if len(data) != 2 + n:
    fail(f"expected {2 + n} tokens, got {len(data)}")
for i in range(n):
    v = int(data[2 + i])
    if not -10**9 <= v <= 10**9:
        fail(f"a[{i + 1}] = {v} is outside -10^9..10^9")
