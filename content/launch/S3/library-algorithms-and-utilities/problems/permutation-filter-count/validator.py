import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split()
if len(head) != 2:
    fail(f"line 1: expected 2 numbers, got {len(head)}")
try:
    n, d = int(head[0]), int(head[1])
except ValueError:
    fail("line 1: n and d must be integers")
if not 1 <= n <= 9:
    fail(f"n = {n} is outside 1..9")
if not 0 <= d <= 10**9:
    fail(f"d = {d} is outside 0..10^9")
parts = lines[1].split()
if len(parts) != n:
    fail(f"line 2: expected {n} prices, got {len(parts)}")
for i, s in enumerate(parts):
    try:
        v = int(s)
    except ValueError:
        fail(f"price {i + 1}: {s!r} is not an integer")
    if not 1 <= v <= 10**9:
        fail(f"price {i + 1} = {v} is outside 1..10^9")
