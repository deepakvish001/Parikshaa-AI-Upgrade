import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


NUM = re.compile(r"0|[1-9][0-9]*")
ROW = re.compile(r"[.#]+")
text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split(" ")
if len(head) != 3 or not all(NUM.fullmatch(t) for t in head):
    fail(f"first line {lines[0]!r} is not 3 integers")
n, m, q = (int(t) for t in head)
if not 1 <= n <= 1000:
    fail(f"n = {n} is outside 1..1000")
if not 1 <= m <= 1000:
    fail(f"m = {m} is outside 1..1000")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(lines) != 1 + n + q:
    fail(f"expected {1 + n + q} lines, got {len(lines)}")
for i in range(1, n + 1):
    if not ROW.fullmatch(lines[i]) or len(lines[i]) != m:
        fail(f"row {i}: {lines[i][:40]!r} is not {m} characters of '.' and '#'")
for k in range(q):
    parts = lines[1 + n + k].split(" ")
    if len(parts) != 4 or not all(NUM.fullmatch(t) for t in parts):
        fail(f"query {k + 1}: {lines[1 + n + k]!r} is not 4 integers")
    r1, c1, r2, c2 = (int(t) for t in parts)
    if not 1 <= r1 <= r2 <= n:
        fail(f"query {k + 1}: rows {r1} {r2} break 1 <= r1 <= r2 <= n")
    if not 1 <= c1 <= c2 <= m:
        fail(f"query {k + 1}: columns {c1} {c2} break 1 <= c1 <= c2 <= m")
