import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or q")
for name, t in (("n", data[0]), ("q", data[1])):
    if not re.fullmatch(r"[1-9]\d*", t):
        fail(f"{name}: {t!r} is not a positive integer")
n, q = int(data[0]), int(data[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(data) != 2 + q:
    fail(f"expected {2 + q} tokens, got {len(data)}")
for j in range(q):
    t = data[2 + j]
    if not re.fullmatch(r"[1-9]\d*", t) or int(t) > n:
        fail(f"request {j + 1}: {t!r} is outside 1..{n}")
