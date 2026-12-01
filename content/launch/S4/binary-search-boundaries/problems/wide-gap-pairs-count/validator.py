import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and d")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
n, d = int(data[0]), int(data[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 0 <= d <= 10**9:
    fail(f"d = {d} is outside 0..10^9")
if len(data) != 2 + n:
    fail(f"expected {2 + n} tokens, got {len(data)}")
a = [int(v) for v in data[2:]]
for i, v in enumerate(a):
    if not 0 <= v <= 10**9:
        fail(f"a[{i + 1}] = {v} is outside 0..10^9")
    if i > 0 and a[i - 1] > v:
        fail(f"a[{i}] = {a[i - 1]} > a[{i + 1}] = {v}: the days must be non-decreasing")
