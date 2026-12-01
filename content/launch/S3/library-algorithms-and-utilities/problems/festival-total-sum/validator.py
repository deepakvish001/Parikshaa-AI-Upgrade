import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
if not re.fullmatch(r"[1-9]\d*", data[0]):
    fail(f"n: {data[0]!r} is not a positive integer")
n = int(data[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} numbers, got {len(data)}")
for i, tok in enumerate(data[1:]):
    if not re.fullmatch(r"[1-9]\d*", tok):
        fail(f"amount {i + 1}: {tok!r} is not a positive integer")
    if int(tok) > 2 * 10**9:
        fail(f"amount {i + 1}: {tok} is above 2*10^9")
