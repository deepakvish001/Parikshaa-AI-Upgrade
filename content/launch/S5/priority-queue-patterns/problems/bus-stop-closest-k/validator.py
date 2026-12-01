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
    fail("line 1: expected n k T")
n, k, T = map(int, head)
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if not 1 <= k <= n:
    fail(f"k = {k} is outside 1..n")
if not -1500000000 <= T <= 1500000000:
    fail(f"T = {T} is outside -1500000000..1500000000")
h = lines[1].split()
if len(h) != n:
    fail(f"line 2: expected {n} numbers, got {len(h)}")
for x in h:
    if not -1500000000 <= int(x) <= 1500000000:
        fail(f"house {x} is outside -1500000000..1500000000")
