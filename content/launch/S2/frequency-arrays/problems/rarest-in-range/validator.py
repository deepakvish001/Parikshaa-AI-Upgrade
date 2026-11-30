import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
first = lines[0].split(" ")
if len(first) != 3:
    fail("line 1: expected n, L and R")
n, lo, hi = int(first[0]), int(first[1]), int(first[2])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= lo <= hi <= 100000:
    fail(f"L = {lo}, R = {hi}: need 1 <= L <= R <= 100000")
if lines[1] != lines[1].strip() or "  " in lines[1]:
    fail("line 2: numbers must be separated by single spaces")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"line 2: expected {n} numbers, got {len(parts)}")
for p in parts:
    v = int(p)
    if not 1 <= v <= 100000:
        fail(f"line 2: {v} is outside 1..100000")
