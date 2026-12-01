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
if not 1 <= n <= 2000:
    fail(f"n = {n} is outside 1..2000")
if len(data) != 1 + 2 * n:
    fail(f"expected {1 + 2 * n} tokens, got {len(data)}")
seen = set()
for p in range(n):
    x, y = int(data[1 + 2 * p]), int(data[2 + 2 * p])
    if not (0 <= x <= 10**9 and 0 <= y <= 10**9):
        fail(f"peg {p + 1} = ({x}, {y}) is outside 0..10^9")
    if (x, y) in seen:
        fail(f"peg {p + 1} = ({x}, {y}) repeats an earlier peg")
    seen.add((x, y))
