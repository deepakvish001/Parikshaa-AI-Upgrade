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
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if len(data) != 1 + 2 * n:
    fail(f"expected {1 + 2 * n} tokens, got {len(data)}")
for i in range(n):
    t, w = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    if not 1 <= t <= 10000:
        fail(f"bag {i + 1}: t = {t} is outside 1..10000")
    if not 0 <= w <= 10000:
        fail(f"bag {i + 1}: w = {w} is outside 0..10000")
