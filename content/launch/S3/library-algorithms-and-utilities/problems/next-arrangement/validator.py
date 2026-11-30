import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
data = sys.stdin.read().split()
if not data:
    fail("missing n")
if not POS.fullmatch(data[0]) or int(data[0]) > 100000:
    fail(f"n: {data[0]!r} is outside 1..100000")
n = int(data[0])
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
for i in range(n):
    v = data[1 + i]
    if not POS.fullmatch(v) or int(v) > 10**6:
        fail(f"code {i + 1}: {v!r} is outside 1..10^6")
