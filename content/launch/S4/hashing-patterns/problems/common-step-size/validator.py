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
    if not INT.match(t) or t == "-0":
        fail(f"token {t!r} is not an integer")
n = int(data[0])
if not 2 <= n <= 200000:
    fail(f"n = {n} is outside 2..200000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
for i in range(n):
    v = int(data[1 + i])
    if not -10**9 <= v <= 10**9:
        fail(f"b[{i + 1}] = {v} is outside -10^9..10^9")
