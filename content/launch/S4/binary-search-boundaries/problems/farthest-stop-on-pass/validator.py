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
if not 2 <= n <= 200000:
    fail(f"n = {n} is outside 2..200000")
if not 1 <= q <= 200000:
    fail(f"q = {q} is outside 1..200000")
if len(data) != 2 + (n - 1) + 2 * q:
    fail(f"expected {2 + (n - 1) + 2 * q} tokens, got {len(data)}")
for i in range(n - 1):
    v = int(data[2 + i])
    if not 1 <= v <= 10**9:
        fail(f"f[{i + 1}] = {v} is outside 1..10^9")
base = 2 + n - 1
for k in range(q):
    l, b = int(data[base + 2 * k]), int(data[base + 2 * k + 1])
    if not 1 <= l <= n:
        fail(f"rider {k + 1}: l = {l} is outside 1..n")
    if not 0 <= b <= 10**15:
        fail(f"rider {k + 1}: B = {b} is outside 0..10^15")
