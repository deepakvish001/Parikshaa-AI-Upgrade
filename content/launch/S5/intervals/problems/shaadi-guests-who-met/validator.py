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
if not 1 <= n <= 8 * 10**4:
    fail(f"n = {n} is outside 1..8 * 10^4")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for q in range(1, n + 1):
    p = lines[q].split()
    if len(p) != 2:
        fail(f"line {q + 1}: expected 'a b'")
    a, b = int(p[0]), int(p[1])
    if not 0 <= a < b <= 10**4:
        fail(f"line {q + 1}: need 0 <= a < b <= 10^4, got {a} {b}")
