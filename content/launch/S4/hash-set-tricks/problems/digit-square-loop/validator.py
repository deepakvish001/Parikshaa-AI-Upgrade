import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing w and q")
for tok in data:
    if not INT.match(tok):
        fail(f"token {tok!r} is not an integer")
w, q = int(data[0]), int(data[1])
if w not in (2, 4, 6, 8):
    fail(f"w = {w} is not 2, 4, 6 or 8")
if not 1 <= q <= 100:
    fail(f"q = {q} is outside 1..100")
if len(data) != 2 + q:
    fail(f"expected {2 + q} tokens, got {len(data)}")
for k in range(q):
    x = int(data[2 + k])
    if not 0 <= x < 10**w:
        fail(f"start {k + 1} = {x} is outside 0..10^w - 1")
