import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if not data:
    fail("missing n")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
n = int(data[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if len(data) != 1 + 4 * n:
    fail(f"expected {1 + 4 * n} tokens, got {len(data)}")
for i in range(2 * n):
    a, b = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    if not 0 <= a <= 10**9:
        fail(f"a[{i + 1}] = {a} is outside 0..10^9")
    if not 0 <= b <= 10**9:
        fail(f"b[{i + 1}] = {b} is outside 0..10^9")
