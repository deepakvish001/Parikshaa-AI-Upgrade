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
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
if len(data) != 1 + q:
    fail(f"expected {1 + q} tokens, got {len(data)}")
for k in range(q):
    n = int(data[1 + k])
    if not 1 <= n <= 10**15:
        fail(f"query {k + 1}: N = {n} is outside 1..10^15")
