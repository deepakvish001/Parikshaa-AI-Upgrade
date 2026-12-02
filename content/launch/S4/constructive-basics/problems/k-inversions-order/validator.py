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
if len(data) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} tokens, got {len(data)}")
total = 0
for c in range(t):
    n, k = int(data[1 + 2 * c]), int(data[2 + 2 * c])
    if not 1 <= n <= 100000:
        fail(f"case {c + 1}: n = {n} is outside 1..100000")
    if not 0 <= k <= 10**10:
        fail(f"case {c + 1}: k = {k} is outside 0..10^10")
    total += n
if total > 100000:
    fail(f"the sum of n is {total}, more than 100000")
