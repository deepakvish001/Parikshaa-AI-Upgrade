import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
n = int(lines[0])
if not 1 <= n <= 30000:
    fail(f"n = {n} is outside 1..30000")
for k in (1, 2):
    parts = lines[k].split()
    if len(parts) != n:
        fail(f"line {k + 1}: expected {n} numbers, got {len(parts)}")
    for x in parts:
        v = int(x)
        if not 0 <= v <= 10**9:
            fail(f"line {k + 1}: {v} is outside 0..10^9")
