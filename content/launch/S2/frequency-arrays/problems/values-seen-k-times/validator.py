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
if len(first) != 2:
    fail("line 1: expected n and k")
n, k = int(first[0]), int(first[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= k <= n:
    fail(f"k = {k} is outside 1..n")
if lines[1] != lines[1].strip() or "  " in lines[1]:
    fail("line 2: numbers must be separated by single spaces")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"line 2: expected {n} numbers, got {len(parts)}")
for p in parts:
    v = int(p)
    if not 0 <= v <= 100000:
        fail(f"line 2: {v} is outside 0..100000")
