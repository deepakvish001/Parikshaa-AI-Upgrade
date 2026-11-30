import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"[1-9][0-9]*")
text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split(" ")
if len(head) != 2 or not all(INT.fullmatch(t) for t in head):
    fail(f"first line {lines[0]!r} is not 2 positive integers")
n, m = int(head[0]), int(head[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= m <= 100000:
    fail(f"m = {m} is outside 1..100000")
if len(lines) != m + 1:
    fail(f"expected {m + 1} lines, got {len(lines)}")
for j in range(1, m + 1):
    parts = lines[j].split(" ")
    if len(parts) != 3 or not all(INT.fullmatch(t) for t in parts):
        fail(f"group {j}: {lines[j]!r} is not 3 positive integers")
    l, r, x = map(int, parts)
    if not 1 <= l <= r <= n:
        fail(f"group {j}: need 1 <= l <= r <= n, got l = {l}, r = {r}")
    if not 1 <= x <= 1000:
        fail(f"group {j}: x = {x} is outside 1..1000")
