import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and q")
n, q = int(data[0]), int(data[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
if len(data) != 2 + n + q:
    fail(f"expected {2 + n + q} tokens, got {len(data)}")
for i in range(n):
    t = data[2 + i]
    if not re.fullmatch(r"-?\d+", t) or not -10**9 <= int(t) <= 10**9:
        fail(f"a[{i + 1}] = {t!r} is not an integer in -10^9..10^9")
for j in range(q):
    t = data[2 + n + j]
    if not t.isdigit() or not 1 <= int(t) <= n:
        fail(f"query {j + 1}: r = {t!r} is not in 1..n")
