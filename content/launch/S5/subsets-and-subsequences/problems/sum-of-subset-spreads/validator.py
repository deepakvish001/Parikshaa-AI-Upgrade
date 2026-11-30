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
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
vals = lines[1].split()
if len(vals) != n:
    fail(f"line 2: expected {n} prices, got {len(vals)}")
for v in vals:
    if not 1 <= int(v) <= 10**6:
        fail(f"price {v} is outside 1..10^6")
