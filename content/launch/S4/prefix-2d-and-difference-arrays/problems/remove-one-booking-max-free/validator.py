import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing D and n")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
D, n = int(data[0]), int(data[1])
if not 1 <= D <= 1000000:
    fail(f"D = {D} is outside 1..1000000")
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if len(data) != 2 + 2 * n:
    fail(f"expected {2 + 2 * n} tokens, got {len(data)}")
for k in range(n):
    l, r = int(data[2 + 2 * k]), int(data[3 + 2 * k])
    if not 1 <= l <= r <= D:
        fail(f"booking {k + 1}: l = {l}, r = {r} break 1 <= l <= r <= D")
