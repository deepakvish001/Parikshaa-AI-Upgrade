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
if len(head) != 2:
    fail("line 1: expected n k")
n, k = map(int, head)
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..2*10^5")
if not -2 * 10**9 <= k <= 2 * 10**9:
    fail(f"k = {k} is outside -2*10^9..2*10^9")
a = lines[1].split()
if len(a) != n:
    fail(f"line 2: expected {n} numbers, got {len(a)}")
for v in a:
    x = int(v)
    if not -10**9 <= x <= 10**9:
        fail(f"value {x} is outside -10^9..10^9")
