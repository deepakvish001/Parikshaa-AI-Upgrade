import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if not data:
    fail("missing n")
for tok in data:
    if not INT.match(tok):
        fail(f"token {tok!r} is not an integer")
n = int(data[0])
if not 1 <= n <= 130000:
    fail(f"n = {n} is outside 1..130000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
for i in range(n):
    v = int(data[1 + i])
    if not 0 <= v < (1 << 30):
        fail(f"a[{i}] = {v} is outside 0..2^30 - 1")
