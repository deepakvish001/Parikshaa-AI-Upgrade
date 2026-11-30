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
if not 2 <= n <= 20 or n % 2 != 0:
    fail(f"n = {n} must be even and in 2..20")
vals = lines[1].split()
if len(vals) != n:
    fail(f"line 2: expected {n} ratings, got {len(vals)}")
for v in vals:
    if not 1 <= int(v) <= 10**6:
        fail(f"rating {v} is outside 1..10^6")
