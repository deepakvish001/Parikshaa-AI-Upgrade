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
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 1 <= q <= 200000:
    fail(f"q = {q} is outside 1..200000")
if len(data) != 2 + n + q:
    fail(f"expected {2 + n + q} tokens, got {len(data)}")
for i in range(n):
    v = int(data[2 + i])
    if not 1 <= v <= 10**18:
        fail(f"t[{i + 1}] = {v} is outside 1..10^18")
for j in range(q):
    k = int(data[2 + n + j])
    if not 1 <= k <= 10**18:
        fail(f"k of question {j + 1} = {k} is outside 1..10^18")
