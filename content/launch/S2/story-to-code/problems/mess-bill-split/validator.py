import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected 1 line, got {len(lines)}")
parts = lines[0].split()
if len(parts) != 2:
    fail("expected 2 numbers: T n")
T, n = int(parts[0]), int(parts[1])
if not 1 <= n <= 1000000:
    fail(f"n = {n} is outside 1..1000000")
if not n <= T <= 10**12:
    fail(f"T = {T} is outside n..10^12")
