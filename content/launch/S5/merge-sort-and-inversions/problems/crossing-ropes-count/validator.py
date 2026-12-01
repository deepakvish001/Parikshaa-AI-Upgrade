import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) < 2:
    fail("too few lines")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected n q")
n, q = map(int, head)
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..10^5")
if not 1 <= q <= 10000:
    fail(f"q = {q} is outside 1..10^4")
if len(lines) != q + 2:
    fail(f"expected {q + 2} lines, got {len(lines)}")
p = list(map(int, lines[1].split()))
if len(p) != n or sorted(p) != list(range(1, n + 1)):
    fail("line 2 is not a permutation of 1..n")
total = 0
for t in range(q):
    parts = lines[2 + t].split()
    if len(parts) != 2:
        fail(f"line {t + 3}: expected x y")
    x, y = map(int, parts)
    if not (1 <= x <= n and 1 <= y <= n):
        fail(f"line {t + 3}: x or y outside 1..n")
    total += abs(x - y)
if total > 10**7:
    fail(f"sum of |x - y| is {total}, more than 10^7")
