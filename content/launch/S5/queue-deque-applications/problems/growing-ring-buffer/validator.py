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
    fail("line 1: expected c0 and q")
c0, q = int(head[0]), int(head[1])
if not 1 <= c0 <= 1000:
    fail(f"c0 = {c0} is outside 1..1000")
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
for i in range(1, q + 1):
    parts = lines[i].split()
    if parts and parts[0] == "P" and len(parts) == 2:
        if not 1 <= int(parts[1]) <= 999:
            fail(f"line {i + 1}: x = {parts[1]} is outside 1..999")
    elif parts != ["O"]:
        fail(f"line {i + 1}: expected 'P x' or 'O'")
