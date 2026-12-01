import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"-?(0|[1-9][0-9]*)$")
lines = sys.stdin.read().split("\n")
while lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split()
if len(head) != 3 or not all(INT.match(t) for t in head):
    fail("first line must be 3 integers n m k")
n, m, k = map(int, head)
if not 1 <= n <= 500:
    fail(f"n = {n} is outside 1..500")
if not 1 <= m <= 500:
    fail(f"m = {m} is outside 1..500")
if not 0 <= k <= 10**9:
    fail(f"k = {k} is outside 0..10^9")
if len(lines) != n + 1:
    fail(f"expected {n} grid lines, got {len(lines) - 1}")
for i in range(n):
    row = lines[1 + i].split()
    if len(row) != m:
        fail(f"row {i + 1} has {len(row)} values, expected {m}")
    for t in row:
        if not INT.match(t):
            fail(f"row {i + 1}: token {t!r} is not an integer")
        if not 0 <= int(t) <= 99:
            fail(f"row {i + 1}: code {t} is outside 0..99")
