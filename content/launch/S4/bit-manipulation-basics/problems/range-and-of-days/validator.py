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
if not 1 <= q <= 20000:
    fail(f"q = {q} is outside 1..20000")
if len(data) != 1 + 2 * q:
    fail(f"expected {1 + 2 * q} tokens, got {len(data)}")
for k in range(q):
    l, r = int(data[1 + 2 * k]), int(data[2 + 2 * k])
    if not 0 <= l <= r <= 10**18:
        fail(f"query {k + 1}: l = {l}, r = {r} break 0 <= l <= r <= 10^18")
