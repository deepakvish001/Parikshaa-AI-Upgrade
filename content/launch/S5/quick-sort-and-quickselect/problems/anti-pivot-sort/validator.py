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
a = lines[1].split()
if len(a) != n:
    fail(f"line 2: expected {n} numbers, got {len(a)}")
for v in a:
    x = int(v)
    if not 0 <= x <= 10**9:
        fail(f"sheet number {x} is outside 0..10^9")
