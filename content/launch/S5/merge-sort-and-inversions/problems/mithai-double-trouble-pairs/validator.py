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
    fail(f"n = {n} is outside 1..10^5")
parts = lines[1].split()
if len(parts) != n:
    fail(f"expected {n} numbers, got {len(parts)}")
for k, x in enumerate(parts):
    v = int(x)
    if not -2 * 10**9 <= v <= 2 * 10**9:
        fail(f"number {k + 1} = {v} is outside -2*10^9..2*10^9")
