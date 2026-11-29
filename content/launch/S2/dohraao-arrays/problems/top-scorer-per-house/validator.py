import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected n and h")
n, h = int(head[0]), int(head[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 1 <= h <= 1000:
    fail(f"h = {h} is outside 1..1000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for k in range(1, n + 1):
    parts = lines[k].split(" ")
    if len(parts) != 3:
        fail(f"line {k + 1}: expected name, house and points separated by single spaces")
    name = parts[0]
    if not 1 <= len(name) <= 10 or not name.isascii() or not name.isalpha():
        fail(f"line {k + 1}: name {name!r} must be 1 to 10 English letters")
    house, pts = int(parts[1]), int(parts[2])
    if not 1 <= house <= h:
        fail(f"line {k + 1}: house {house} is outside 1..{h}")
    if not 0 <= pts <= 10000:
        fail(f"line {k + 1}: points {pts} is outside 0..10000")
