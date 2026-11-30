import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
NAT = re.compile(r"0|[1-9]\d*")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or q")
for name, tok in (("n", data[0]), ("q", data[1])):
    if not POS.fullmatch(tok) or int(tok) > 100000:
        fail(f"{name}: {tok!r} is outside 1..100000")
n, q = int(data[0]), int(data[1])
if len(data) != 2 + n + q:
    fail(f"expected {2 + n + q} tokens, got {len(data)}")
prev = -1
for i in range(n):
    v = data[2 + i]
    if not NAT.fullmatch(v) or int(v) > 10**9:
        fail(f"score {i + 1}: {v!r} is outside 0..10^9")
    if int(v) < prev:
        fail(f"score {i + 1}: {v} is smaller than the score before it")
    prev = int(v)
for j in range(q):
    x = data[2 + n + j]
    if not NAT.fullmatch(x) or int(x) > 10**9:
        fail(f"query {j + 1}: {x!r} is outside 0..10^9")
