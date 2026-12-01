import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 1:
    fail("missing n")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
n = int(data[0])
if not 1 <= n <= 400000:
    fail(f"n = {n} is outside 1..400000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
prev = 0
for i in range(n):
    v = int(data[1 + i])
    if not 1 <= v <= 10**9:
        fail(f"c[{i + 1}] = {v} is outside 1..1000000000")
    if v < prev:
        fail(f"the list is not sorted: c[{i + 1}] = {v} < {prev}")
    prev = v
