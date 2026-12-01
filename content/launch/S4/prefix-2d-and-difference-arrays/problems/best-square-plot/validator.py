import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)")
text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split(" ")
if len(head) != 3 or not all(re.fullmatch(r"[1-9][0-9]*", t) for t in head):
    fail(f"first line {lines[0]!r} is not 3 positive integers")
n, m, k = (int(t) for t in head)
if not 1 <= n <= 1000:
    fail(f"n = {n} is outside 1..1000")
if not 1 <= m <= 1000:
    fail(f"m = {m} is outside 1..1000")
if not 1 <= k <= min(n, m):
    fail(f"k = {k} is outside 1..min(n, m)")
if len(lines) != 1 + n:
    fail(f"expected {1 + n} lines, got {len(lines)}")
for i in range(1, n + 1):
    parts = lines[i].split(" ")
    if len(parts) != m:
        fail(f"row {i}: expected {m} values, got {len(parts)}")
    for j, t in enumerate(parts):
        if not INT.fullmatch(t) or t == "-0":
            fail(f"row {i}, column {j + 1}: {t!r} is not an integer")
        if not -10**9 <= int(t) <= 10**9:
            fail(f"row {i}, column {j + 1}: {t} is outside -10^9..10^9")
