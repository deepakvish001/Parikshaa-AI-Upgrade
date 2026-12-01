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
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..5*10^4")
parts = lines[1].split()
if len(parts) != n:
    fail(f"expected {n} scores, got {len(parts)}")
for k, x in enumerate(parts):
    v = int(x)
    if not -10**9 <= v <= 10**9:
        fail(f"score {k + 1} = {v} is outside -10^9..10^9")
