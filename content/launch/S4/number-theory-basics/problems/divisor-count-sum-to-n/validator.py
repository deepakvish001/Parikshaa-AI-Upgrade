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
if not 1 <= q <= 10:
    fail(f"q = {q} is outside 1..10")
if len(data) != 1 + q:
    fail(f"expected {1 + q} tokens, got {len(data)}")
for i in range(q):
    n = int(data[1 + i])
    if not 1 <= n <= 10**12:
        fail(f"n = {n} in question {i + 1} is outside 1..10^12")
