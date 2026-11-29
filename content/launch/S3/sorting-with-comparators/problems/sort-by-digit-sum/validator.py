import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 40000:
    fail(f"n = {n} is outside 1..40000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
for i, tok in enumerate(data[1:]):
    if not re.fullmatch(r"0|[1-9][0-9]*", tok):
        fail(f"value {i + 1}: {tok!r} is not a plain non-negative integer")
    if int(tok) > 10**18:
        fail(f"value {i + 1}: {tok} is above 10^18")
