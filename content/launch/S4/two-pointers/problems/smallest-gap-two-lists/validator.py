import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and m")
for t in data:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
n, m = int(data[0]), int(data[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= m <= 100000:
    fail(f"m = {m} is outside 1..100000")
if len(data) != 2 + n + m:
    fail(f"expected {2 + n + m} tokens, got {len(data)}")
for name, vals in (("a", data[2:2 + n]), ("b", data[2 + n:])):
    prev = -1
    for i, t in enumerate(vals):
        v = int(t)
        if not 0 <= v <= 10**9:
            fail(f"{name}[{i + 1}] = {v} is outside 0..1000000000")
        if v < prev:
            fail(f"{name} is not sorted: {name}[{i + 1}] = {v} < {prev}")
        prev = v
