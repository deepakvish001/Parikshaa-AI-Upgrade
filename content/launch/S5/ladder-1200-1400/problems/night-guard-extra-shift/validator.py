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
if len(head) != 3:
    fail("line 1: expected 'n T D'")
n, T, D = int(head[0]), int(head[1]), int(head[2])
if not 1 <= n <= 4 * 10**4:
    fail(f"n = {n} is outside 1..4 * 10^4")
if not 1 <= T <= 10**9:
    fail(f"T = {T} is outside 1..10^9")
if not 1 <= D <= T:
    fail(f"D = {D} is outside 1..T")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for k in range(1, n + 1):
    p = lines[k].split()
    if len(p) != 2:
        fail(f"line {k + 1}: expected 'a b'")
    a, b = int(p[0]), int(p[1])
    if not 0 <= a < b <= T:
        fail(f"line {k + 1}: need 0 <= a < b <= T, got {a} {b}")
