import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"[1-9][0-9]*$")
data = sys.stdin.read().split()
if not data:
    fail("missing q")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not a positive integer")
q = int(data[0])
if not 1 <= q <= 20000:
    fail(f"q = {q} is outside 1..20000")
if len(data) != 1 + 3 * q:
    fail(f"expected {1 + 3 * q} tokens, got {len(data)}")
for t in range(q):
    n, a, b = int(data[1 + 3 * t]), int(data[2 + 3 * t]), int(data[3 + 3 * t])
    if not 1 <= n <= 10**9:
        fail(f"round {t + 1}: n = {n} is outside 1..1000000000")
    if not 1 <= a <= 10**9 or not 1 <= b <= 10**9:
        fail(f"round {t + 1}: a = {a}, b = {b} must be in 1..1000000000")
