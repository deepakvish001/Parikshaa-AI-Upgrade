import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
n = int(lines[0])
if not 1 <= n <= 40000:
    fail(f"n = {n} is outside 1..40000")
parts = lines[1].split()
if len(parts) != n:
    fail(f"line 2: expected {n} prices, got {len(parts)}")
for p in parts:
    v = int(p)
    if not 1 <= v <= 10**6:
        fail(f"line 2: {v} is outside 1..10^6")
