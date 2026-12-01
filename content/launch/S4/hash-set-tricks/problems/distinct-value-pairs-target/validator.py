import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
text = sys.stdin.read()
lines = text.split("\n")
if len(lines) < 2:
    fail("expected 2 lines")
data = text.split()
for tok in data:
    if not INT.match(tok):
        fail(f"token {tok!r} is not an integer")
if len(data) < 2:
    fail("missing n and T")
n, t = int(data[0]), int(data[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not -2000000000 <= t <= 2000000000:
    fail(f"T = {t} is outside -2000000000..2000000000")
if len(lines[0].split()) != 2:
    fail("the first line must hold exactly n and T")
if len(data) != 2 + n:
    fail(f"expected {2 + n} tokens, got {len(data)}")
for i in range(n):
    v = int(data[2 + i])
    if not -10**9 <= v <= 10**9:
        fail(f"a[{i + 1}] = {v} is outside -10^9..10^9")
