import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
for i, tok in enumerate(data[1:]):
    if not re.fullmatch(r"-?(0|[1-9][0-9]*)", tok) or tok == "-0":
        fail(f"value {i + 1}: {tok!r} is not a plain integer")
    v = int(tok)
    if not -(2**31) <= v <= 2**31 - 1:
        fail(f"value {i + 1}: {v} does not fit in a 32-bit signed int")
