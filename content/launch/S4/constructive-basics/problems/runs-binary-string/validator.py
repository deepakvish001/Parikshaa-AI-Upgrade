import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if not data:
    fail("missing t")
for tok in data:
    if not INT.match(tok):
        fail(f"token {tok!r} is not an integer")
t = int(data[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(data) != 1 + 3 * t:
    fail(f"expected {1 + 3 * t} tokens, got {len(data)}")
total = 0
for c in range(t):
    a, b, x = int(data[1 + 3 * c]), int(data[2 + 3 * c]), int(data[3 + 3 * c])
    if a < 0 or b < 0:
        fail(f"case {c + 1}: a = {a}, b = {b} must not be negative")
    if not 2 <= a + b <= 500000:
        fail(f"case {c + 1}: a + b = {a + b} is outside 2..500000")
    if not 1 <= x <= a + b - 1:
        fail(f"case {c + 1}: x = {x} is outside 1..a + b - 1")
    total += a + b
if total > 500000:
    fail(f"the sum of a + b is {total}, more than 500000")
