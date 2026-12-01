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
    fail("line 1: expected n and k")
n, k = int(head[0]), int(head[1])
if not 1 <= n <= 22:
    fail(f"n = {n} is outside 1..22")
if not 2 <= k <= 8:
    fail(f"k = {k} is outside 2..8")
w = lines[1].split()
if len(w) != n:
    fail(f"line 2: expected {n} weights, got {len(w)}")
for x in w:
    if x != str(int(x)) or not 1 <= int(x) <= 10 ** 6:
        fail(f"weight {x} is outside 1..10^6")
