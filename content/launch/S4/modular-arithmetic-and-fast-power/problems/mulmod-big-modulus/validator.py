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
if not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail(f"first line {lines[0]!r} is not a positive integer")
q = int(lines[0])
if not 1 <= q <= 10000:
    fail(f"q = {q} is outside 1..10000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
num = re.compile(r"0|[1-9][0-9]*")
for i in range(1, q + 1):
    parts = lines[i].split(" ")
    if len(parts) != 3 or not all(num.fullmatch(t) for t in parts):
        fail(f"line {i + 1}: {lines[i]!r} is not 3 non-negative integers")
    a, b, m = map(int, parts)
    if not 1 <= m <= 10**18:
        fail(f"line {i + 1}: m = {m} is outside 1..10^18")
    if a >= m or b >= m:
        fail(f"line {i + 1}: a and b must be below m")
