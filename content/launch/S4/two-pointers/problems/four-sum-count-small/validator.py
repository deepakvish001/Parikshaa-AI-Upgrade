import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and t")
for tok in data:
    if not INT.match(tok):
        fail(f"token {tok!r} is not an integer")
n, t = int(data[0]), int(data[1])
if not 1 <= n <= 1000:
    fail(f"n = {n} is outside 1..1000")
if not 1 <= t <= 4 * 10**9:
    fail(f"t = {t} is outside 1..4000000000")
if len(data) != 2 + n:
    fail(f"expected {2 + n} tokens, got {len(data)}")
for i in range(n):
    v = int(data[2 + i])
    if not 1 <= v <= 10**9:
        fail(f"w[{i + 1}] = {v} is outside 1..10^9")
