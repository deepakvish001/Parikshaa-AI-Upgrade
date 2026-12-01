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
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(data) != 2 + n + q:
    fail(f"expected {2 + n + q} tokens, got {len(data)}")
a = [int(v) for v in data[2:2 + n]]
for i, v in enumerate(a):
    if not 1 <= v <= 10**9:
        fail(f"a[{i + 1}] = {v} is outside 1..10^9")
drops = 0
for i in range(n - 1):
    if a[i] == a[i + 1]:
        fail(f"a[{i + 1}] = a[{i + 2}]: the weights must be different")
    if a[i] > a[i + 1]:
        drops += 1
if drops > 1:
    fail("the list drops more than once: it is not a turned sorted list")
if drops == 1 and not a[n - 1] < a[0]:
    fail("the list drops once but a[n] >= a[1]: it is not a turned sorted list")
for t in range(q):
    x = int(data[2 + n + t])
    if not 1 <= x <= 10**9:
        fail(f"x[{t + 1}] = {x} is outside 1..10^9")
