import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
first = lines[0].split()
if len(first) != 2:
    fail("line 1: expected n and m")
n, m = int(first[0]), int(first[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= m <= 1000:
    fail(f"m = {m} is outside 1..1000")
if lines[1] != lines[1].strip() or "  " in lines[1]:
    fail("line 2: use single spaces and no spaces at the ends")
parts = lines[1].split()
if len(parts) != n:
    fail(f"line 2: expected {n} numbers, got {len(parts)}")
for p in parts:
    v = int(p)
    if not 1 <= v <= m:
        fail(f"line 2: vote {v} is outside 1..{m}")
