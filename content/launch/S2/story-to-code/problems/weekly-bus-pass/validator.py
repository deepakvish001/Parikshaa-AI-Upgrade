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
if len(first) != 3:
    fail("line 1: expected 3 numbers n c p")
n, c, p = map(int, first)
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= c <= 10**9:
    fail(f"c = {c} is outside 1..10^9")
if not 1 <= p <= 10**9:
    fail(f"p = {p} is outside 1..10^9")
parts = lines[1].split()
if len(parts) != n:
    fail(f"line 2: expected {n} numbers, got {len(parts)}")
for x in parts:
    v = int(x)
    if not 0 <= v <= 1000:
        fail(f"line 2: {v} is outside 0..1000")
