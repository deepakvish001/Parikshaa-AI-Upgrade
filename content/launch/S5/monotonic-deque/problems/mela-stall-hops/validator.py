import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split()
if len(head) != 3:
    fail("line 1: expected 'n k c'")
n, k, c = int(head[0]), int(head[1]), int(head[2])
if not 1 <= n <= 10**5:
    fail(f"n = {n} is outside 1..10^5")
if not 1 <= k <= n:
    fail(f"k = {k} is outside 1..n")
if not 0 <= c <= 10**5:
    fail(f"c = {c} is outside 0..10^5")
a = lines[1].split()
if len(a) != n:
    fail(f"expected {n} values, got {len(a)}")
for x in a:
    if not -10**5 <= int(x) <= 10**5:
        fail(f"value {x} is outside -10^5..10^5")
