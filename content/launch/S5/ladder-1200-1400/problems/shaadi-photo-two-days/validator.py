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
if not 1 <= n <= 5 * 10**4:
    fail(f"n = {n} is outside 1..5 * 10^4")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for k in range(1, n + 1):
    p = lines[k].split()
    if len(p) != 2:
        fail(f"line {k + 1}: expected 'a b'")
    a, b = int(p[0]), int(p[1])
    if not 1 <= a < b <= 10**6:
        fail(f"line {k + 1}: need 1 <= a < b <= 10^6, got {a} {b}")
