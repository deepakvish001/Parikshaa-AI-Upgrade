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
    fail("line 1: expected n and W")
n, W = int(head[0]), int(head[1])
if not 1 <= n <= 36:
    fail(f"n = {n} is outside 1..36")
if not 1 <= W <= 10**14:
    fail(f"W = {W} is outside 1..10^14")
w = lines[1].split()
if len(w) != n:
    fail(f"expected {n} values, got {len(w)}")
for x in w:
    if str(int(x)) != x or not 1 <= int(x) <= 10**12:
        fail(f"value {x} is outside 1..10^12")
