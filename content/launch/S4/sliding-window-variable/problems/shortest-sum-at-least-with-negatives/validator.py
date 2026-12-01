import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
first, second = lines[0].split(" "), lines[1].split(" ")
for t in first + second:
    if not INT.match(t):
        fail(f"token {t!r} is not an integer")
if len(first) != 2:
    fail("line 1 must hold n and K")
n, k = int(first[0]), int(first[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 1 <= k <= 10**15:
    fail(f"K = {k} is outside 1..10^15")
if len(second) != n:
    fail(f"line 2 has {len(second)} values, expected {n}")
for i, t in enumerate(second):
    v = int(t)
    if not -10**9 <= v <= 10**9:
        fail(f"a[{i + 1}] = {v} is outside -10^9..10^9")
