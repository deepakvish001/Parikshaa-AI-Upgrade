import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split()
if len(head) != 1:
    fail("line 1: expected 'n'")
n = int(head[0])
if not 1 <= n <= 5 * 10**4:
    fail(f"n = {n} is outside 1..5 * 10^4")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
seen = set()
for k in range(1, n + 1):
    p = lines[k].split()
    if len(p) != 2:
        fail(f"line {k + 1}: expected 'l r'")
    a, b = int(p[0]), int(p[1])
    if not 0 <= a < b <= 10**6:
        fail(f"line {k + 1}: need 0 <= l < r <= 10^6, got {a} {b}")
    if (a, b) in seen:
        fail(f"line {k + 1}: mural {a} {b} appears twice")
    seen.add((a, b))
