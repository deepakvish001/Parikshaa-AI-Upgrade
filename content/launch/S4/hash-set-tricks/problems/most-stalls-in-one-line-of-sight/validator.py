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
if len(data) != 1 + 2 * n:
    fail(f"expected {1 + 2 * n} tokens, got {len(data)}")
for i in range(n):
    x, y = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    if not (-10**9 <= x <= 10**9 and -10**9 <= y <= 10**9):
        fail(f"stall {i + 1}: ({x}, {y}) is outside -10^9..10^9")
    if x == 0 and y == 0:
        fail(f"stall {i + 1} is at the tower (0, 0)")
