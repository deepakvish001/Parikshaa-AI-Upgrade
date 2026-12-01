import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if not data:
    fail("missing q")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not a non-negative integer")
q = int(data[0])
if not 1 <= q <= 100:
    fail(f"q = {q} is outside 1..100")
if len(data) != 1 + 2 * q:
    fail(f"expected {1 + 2 * q} tokens, got {len(data)}")
for j in range(q):
    n, m = int(data[1 + 2 * j]), int(data[2 + 2 * j])
    if not 1 <= n <= 10**18:
        fail(f"question {j + 1}: n = {n} is outside 1..10^18")
    if not 2 <= m <= 10**12:
        fail(f"question {j + 1}: m = {m} is outside 2..10^12")
