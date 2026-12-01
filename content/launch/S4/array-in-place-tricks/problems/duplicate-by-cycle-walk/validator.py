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
if not 1 <= n <= 140000:
    fail(f"n = {n} is outside 1..140000")
if len(data) != n + 2:
    fail(f"expected {n + 2} tokens, got {len(data)}")
count = [0] * (n + 1)
for i in range(n + 1):
    v = int(data[1 + i])
    if not 1 <= v <= n:
        fail(f"token {i + 1} = {v} is outside 1..{n}")
    count[v] += 1
repeated = [v for v in range(1, n + 1) if count[v] >= 2]
if len(repeated) != 1:
    fail(f"expected exactly 1 repeated value, found {len(repeated)}")
