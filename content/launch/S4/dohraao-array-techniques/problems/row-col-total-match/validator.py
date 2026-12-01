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
if not 1 <= n <= 200000 or not 1 <= m <= 200000:
    fail(f"n = {n} or m = {m} is outside 1..200000")
if n * m > 200000:
    fail(f"n * m = {n * m} is above 200000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for i in range(n):
    parts = lines[1 + i].split(" ")
    if len(parts) != m:
        fail(f"row {i + 1}: expected {m} values, got {len(parts)}")
    for j, t in enumerate(parts):
        if not re.fullmatch(r"-?(0|[1-9][0-9]*)", t) or t == "-0":
            fail(f"row {i + 1}, column {j + 1}: {t!r} is not an integer")
        if not -10**9 <= int(t) <= 10**9:
            fail(f"row {i + 1}, column {j + 1}: {t} is outside -10^9..10^9")
