import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


LIMIT = 2 * 10**9
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split()
if len(head) != 2 or lines[0] != " ".join(head):
    fail("line 1: expected n and t separated by one space")
n, t = int(head[0]), int(head[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not -LIMIT <= t <= LIMIT:
    fail(f"t = {t} is outside -2*10^9..2*10^9")
if lines[1] != lines[1].strip() or "  " in lines[1]:
    fail("line 2: numbers must be separated by single spaces")
parts = lines[1].split()
if len(parts) != n:
    fail(f"line 2: expected {n} numbers, got {len(parts)}")
for p in parts:
    v = int(p)
    if not -LIMIT <= v <= LIMIT:
        fail(f"line 2: {v} is outside -2*10^9..2*10^9")
