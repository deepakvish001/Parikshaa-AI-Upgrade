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
if len(lines) < 2:
    fail("missing lines")
head = lines[0].split(" ")
if len(head) != 2 or not all(INT.fullmatch(t) for t in head):
    fail(f"first line {lines[0]!r} is not 2 integers")
n, q = int(head[0]), int(head[1])
if not 1 <= n <= 30000:
    fail(f"n = {n} is outside 1..30000")
if not 1 <= q <= 30000:
    fail(f"q = {q} is outside 1..30000")
if len(lines) != 2 + q:
    fail(f"expected {2 + q} lines, got {len(lines)}")
hs = lines[1].split(" ")
if len(hs) != n:
    fail(f"expected {n} heights, got {len(hs)}")
for i, t in enumerate(hs):
    if not INT.fullmatch(t) or int(t) > 10**9:
        fail(f"height {i + 1}: {t!r} is not an integer in 0..10^9")
for j in range(q):
    parts = lines[2 + j].split(" ")
    if len(parts) != 2 or not all(INT.fullmatch(t) for t in parts):
        fail(f"query {j + 1}: {lines[2 + j]!r} is not 2 integers")
    l, r = int(parts[0]), int(parts[1])
    if not (1 <= l <= n and 1 <= r <= n):
        fail(f"query {j + 1}: {l} {r} is outside 1..n")
