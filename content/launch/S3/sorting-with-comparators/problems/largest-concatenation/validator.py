import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
total = 0
for i, tok in enumerate(data[1:]):
    if not re.fullmatch(r"0|[1-9][0-9]*", tok):
        fail(f"number {i + 1}: {tok[:30]!r} is not a number without leading zeros")
    total += len(tok)
if total > 500000:
    fail(f"total length {total} is above 5*10^5")
