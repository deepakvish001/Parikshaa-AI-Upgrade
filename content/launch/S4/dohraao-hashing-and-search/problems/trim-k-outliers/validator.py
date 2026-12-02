import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing g and k")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
g, k = int(data[0]), int(data[1])
if not 1 <= g <= 200000:
    fail(f"g = {g} is outside 1..200000")
if len(data) != 2 + 2 * g:
    fail(f"expected {2 + 2 * g} tokens, got {len(data)}")
total = 0
for t in range(g):
    v, c = int(data[2 + 2 * t]), int(data[3 + 2 * t])
    if not -10**9 <= v <= 10**9:
        fail(f"reading {t + 1} = {v} is outside -10^9..10^9")
    if not 1 <= c <= 10**9:
        fail(f"count {t + 1} = {c} is outside 1..10^9")
    total += c
if not 0 <= k <= total - 1:
    fail(f"k = {k} is outside 0..N - 1 = {total - 1}")
