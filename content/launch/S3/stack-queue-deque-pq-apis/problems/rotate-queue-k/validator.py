import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or q")
if not POS.fullmatch(data[0]) or not POS.fullmatch(data[1]):
    fail("n and q must be positive integers")
n, q = int(data[0]), int(data[1])
if not 1 <= n <= 1000:
    fail(f"n = {n} is outside 1..1000")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(data) < 2 + n:
    fail("missing badges")
for i in range(n):
    t = data[2 + i]
    if not POS.fullmatch(t) or int(t) > 10**9:
        fail(f"badge {i + 1} = {t!r} is outside 1..10^9")
p = 2 + n
size = n
prints = 0
for j in range(q):
    if p >= len(data):
        fail(f"operation {j + 1} is missing")
    op = data[p]
    p += 1
    if op == "R":
        if p >= len(data):
            fail(f"operation {j + 1}: R without k")
        t = data[p]
        p += 1
        if not re.fullmatch(r"0|[1-9]\d*", t) or int(t) > 10**18:
            fail(f"operation {j + 1}: k = {t!r} is outside 0..10^18")
    elif op == "A":
        if p >= len(data):
            fail(f"operation {j + 1}: A without a badge")
        t = data[p]
        p += 1
        if not POS.fullmatch(t) or int(t) > 10**9:
            fail(f"operation {j + 1}: badge {t!r} is outside 1..10^9")
        if size >= 1000:
            fail(f"operation {j + 1}: A would make the roster hold more than 1000 badges")
        size += 1
    elif op == "D":
        size = max(0, size - 1)
        prints += 1
    elif op == "F":
        prints += 1
    else:
        fail(f"operation {j + 1}: unknown operation {op!r}")
if p != len(data):
    fail(f"expected {p} tokens, got {len(data)}")
if prints == 0:
    fail("there must be at least 1 F or D")
