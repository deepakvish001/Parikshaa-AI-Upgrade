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
if len(head) != 2:
    fail("line 1: expected 'n L'")
n, L = int(head[0]), int(head[1])
if not 1 <= n <= 4 * 10**4:
    fail(f"n = {n} is outside 1..4 * 10^4")
if not 1 <= L <= 10**5:
    fail(f"L = {L} is outside 1..10^5")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for k in range(1, n + 1):
    p = lines[k].split()
    if len(p) != 3:
        fail(f"line {k + 1}: expected 'c a b'")
    c, a, b = int(p[0]), int(p[1]), int(p[2])
    if not 1 <= c <= 10**5:
        fail(f"line {k + 1}: c = {c} is outside 1..10^5")
    if not 0 <= a < b <= L:
        fail(f"line {k + 1}: need 0 <= a < b <= L, got {a} {b}")
