import sys
from math import factorial


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected n and c")
n, c = int(head[0]), int(head[1])
if not 1 <= n <= 16:
    fail(f"n = {n} is outside 1..16")
if not 0 <= c <= 10**4:
    fail(f"c = {c} is outside 0..10^4")
a = [int(v) for v in lines[1].split()]
if len(a) != n:
    fail(f"line 2: expected {n} amounts, got {len(a)}")
for v in a:
    if not -1000 <= v <= 1000 or v == 0:
        fail(f"amount {v} is not a non-zero number in -1000..1000")
r = factorial(n)
for v in set(a):
    r //= factorial(a.count(v))
if r > 2 * 10**5:
    fail(f"{r} different lists of the amounts, more than 2 * 10^5")
