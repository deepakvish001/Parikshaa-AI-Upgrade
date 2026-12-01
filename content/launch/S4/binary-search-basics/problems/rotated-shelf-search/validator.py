import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and q")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
n, q = int(data[0]), int(data[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= q <= 200000:
    fail(f"q = {q} is outside 1..200000")
if len(data) != 2 + n + q:
    fail(f"expected {2 + n + q} tokens, got {len(data)}")
a = [int(x) for x in data[2:2 + n]]
for i, v in enumerate(a):
    if not 1 <= v <= 10**9:
        fail(f"a[{i + 1}] = {v} is outside 1..10^9")
drops = sum(1 for i in range(n - 1) if a[i] > a[i + 1])
if len(set(a)) != n:
    fail("the building numbers are not distinct")
if drops > 1 or (drops == 1 and a[-1] > a[0]):
    fail("the sheet is not a sorted list turned at 1 point")
for j in range(q):
    x = int(data[2 + n + j])
    if not 1 <= x <= 10**9:
        fail(f"x[{j + 1}] = {x} is outside 1..10^9")
