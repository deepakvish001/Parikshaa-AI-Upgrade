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
if len(lines) < 1:
    fail("empty input")
head = lines[0].split(" ")
if len(head) != 2 or not all(INT.fullmatch(t) for t in head):
    fail(f"first line {lines[0]!r} is not 2 integers")
n, m = int(head[0]), int(head[1])
if n < 1 or m < 1 or n * m > 100000:
    fail(f"n = {n}, m = {m}: need n, m >= 1 and n * m <= 10^5")
if len(lines) != n + 3:
    fail(f"expected {n + 3} lines, got {len(lines)}")
a = []
for i in range(n):
    parts = lines[1 + i].split(" ")
    if len(parts) != m:
        fail(f"row {i + 1}: expected {m} numbers, got {len(parts)}")
    row = []
    for j, t in enumerate(parts):
        if not INT.fullmatch(t) or int(t) > 10**9:
            fail(f"row {i + 1}, column {j + 1}: {t!r} is not an integer in 0..10^9")
        row.append(int(t))
    for j in range(1, m):
        if row[j] < row[j - 1]:
            fail(f"row {i + 1} goes down at column {j + 1}")
    if a:
        for j in range(m):
            if row[j] < a[-1][j]:
                fail(f"column {j + 1} goes down at row {i + 1}")
    a.append(row)
qs = lines[n + 1]
if not INT.fullmatch(qs):
    fail(f"q line {qs!r} is not an integer")
q = int(qs)
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..10^5")
parts = lines[n + 2].split(" ")
if len(parts) != q:
    fail(f"expected {q} requests, got {len(parts)}")
for k, t in enumerate(parts):
    if not INT.fullmatch(t) or int(t) > 10**9:
        fail(f"request {k + 1}: {t!r} is not an integer in 0..10^9")
