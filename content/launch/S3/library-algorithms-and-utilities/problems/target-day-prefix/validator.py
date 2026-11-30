import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
NONNEG = re.compile(r"0|[1-9]\d*")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or q")
if not POS.fullmatch(data[0]) or int(data[0]) > 200000:
    fail(f"n: {data[0]!r} is outside 1..200000")
if not POS.fullmatch(data[1]) or int(data[1]) > 100000:
    fail(f"q: {data[1]!r} is outside 1..100000")
n, q = int(data[0]), int(data[1])
if len(data) != 2 + n + q:
    fail(f"expected {2 + n + q} tokens, got {len(data)}")
for i in range(n):
    t = data[2 + i]
    if not NONNEG.fullmatch(t) or int(t) > 10**9:
        fail(f"day {i + 1}: amount {t!r} is outside 0..10^9")
for j in range(q):
    x = data[2 + n + j]
    if not POS.fullmatch(x) or int(x) > 10**14:
        fail(f"target {j + 1}: T = {x!r} is outside 1..10^14")
