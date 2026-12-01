import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split(" ")
if len(head) != 2 or not all(re.fullmatch(r"[1-9][0-9]*", t) for t in head):
    fail(f"first line {lines[0]!r} is not 2 positive integers")
n, m = int(head[0]), int(head[1])
if not (1 <= n <= 1000 and 1 <= m <= 1000):
    fail(f"n = {n} or m = {m} is outside 1..1000")
if n * m > 200000:
    fail(f"n * m = {n * m} is more than 200000")
if len(lines) != 1 + n:
    fail(f"expected {1 + n} lines, got {len(lines)}")
g = []
for i in range(n):
    parts = lines[1 + i].split(" ")
    if len(parts) != m:
        fail(f"row {i + 1} has {len(parts)} values, expected {m}")
    row = []
    for t in parts:
        if not re.fullmatch(r"-?(0|[1-9][0-9]*)", t) or t == "-0":
            fail(f"row {i + 1}: {t!r} is not an integer")
        v = int(t)
        if not -100 <= v <= 100:
            fail(f"row {i + 1}: {v} is outside -100..100")
        row.append(v)
    for j in range(1, m):
        if row[j] > row[j - 1]:
            fail(f"row {i + 1} is not non-increasing at column {j + 1}")
    if g:
        for j in range(m):
            if row[j] > g[-1][j]:
                fail(f"column {j + 1} is not non-increasing at row {i + 1}")
    g.append(row)
