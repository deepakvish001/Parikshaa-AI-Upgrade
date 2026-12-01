import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
n = int(lines[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for i in range(1, n + 1):
    p = lines[i].split()
    if len(p) != 3:
        fail(f"line {i + 1} must be 'l r h'")
    l, r, h = (int(x) for x in p)
    if not 0 <= l < r <= 10 ** 9:
        fail(f"roof {i}: need 0 <= l < r <= 10^9, got {l} {r}")
    if not 1 <= h <= 10 ** 9:
        fail(f"roof {i}: height {h} is outside 1..10^9")
