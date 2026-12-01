import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and q")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not a non-negative integer")
n, q = int(data[0]), int(data[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(data) != 2 + n + q:
    fail(f"expected {2 + n + q} tokens, got {len(data)}")
a = [int(x) for x in data[2:2 + n]]
for i, v in enumerate(a):
    if not 1 <= v <= 10**12:
        fail(f"a[{i + 1}] = {v} is outside 1..10^12")
    if i and a[i - 1] >= v:
        fail(f"a[{i}] = {a[i - 1]} and a[{i + 1}] = {v} are not strictly increasing")
for j in range(q):
    k = int(data[2 + n + j])
    if not 1 <= k <= 10**12:
        fail(f"k number {j + 1} = {k} is outside 1..10^12")
