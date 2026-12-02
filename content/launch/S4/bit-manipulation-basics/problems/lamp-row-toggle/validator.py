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
if len(head) != 2 or not re.fullmatch(r"0|[1-9][0-9]*", head[0]) or not re.fullmatch(r"[1-9][0-9]*", head[1]):
    fail(f"first line {lines[0]!r} is not x and a positive q")
x, q = int(head[0]), int(head[1])
if not 0 <= x <= 2**63 - 1:
    fail(f"x = {x} is outside 0..2^63 - 1")
if not 1 <= q <= 40000:
    fail(f"q = {q} is outside 1..40000")
if len(lines) != q + 1:
    fail(f"expected {q} operation lines, got {len(lines) - 1}")
for k in range(q):
    m = re.fullmatch(r"(set|clear|flip) (0|[1-9][0-9]*)", lines[1 + k])
    if not m:
        fail(f"operation {k + 1}: {lines[1 + k]!r} is not 'set i', 'clear i' or 'flip i'")
    if not 0 <= int(m.group(2)) <= 62:
        fail(f"operation {k + 1}: lamp {m.group(2)} is outside 0..62")
