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
    fail(f"n * m = {n * m} is more than 200000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for i in range(n):
    parts = lines[1 + i].split(" ")
    if len(parts) != m:
        fail(f"row {i + 1}: expected {m} tokens, got {len(parts)}")
    for t in parts:
        if not re.fullmatch(r"[1-9][0-9]?", t):
            fail(f"row {i + 1}: {t!r} is not a token number 1..99")
