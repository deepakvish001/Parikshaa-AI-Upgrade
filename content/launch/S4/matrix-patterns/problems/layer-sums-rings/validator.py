import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"0|[1-9][0-9]*")
text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split(" ")
if len(head) != 2 or not all(INT.fullmatch(t) for t in head):
    fail(f"first line {lines[0]!r} is not 2 integers")
n, m = int(head[0]), int(head[1])
if not (1 <= n <= 1000 and 1 <= m <= 1000 and n * m <= 200000):
    fail(f"n = {n}, m = {m}: need 1..1000 each and n * m <= 2 * 10^5")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for i in range(n):
    parts = lines[1 + i].split(" ")
    if len(parts) != m:
        fail(f"row {i + 1}: expected {m} numbers, got {len(parts)}")
    for j, t in enumerate(parts):
        if not INT.fullmatch(t) or int(t) > 10**9:
            fail(f"row {i + 1}, column {j + 1}: {t!r} is not an integer in 0..10^9")
