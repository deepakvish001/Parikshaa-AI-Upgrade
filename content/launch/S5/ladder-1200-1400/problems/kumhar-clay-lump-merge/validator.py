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
if len(head) != 1:
    fail("line 1 must be 'n'")
n = int(head[0])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
w = lines[1].split()
if len(w) != n:
    fail(f"expected {n} weights, got {len(w)}")
for v in w:
    if not 1 <= int(v) <= 1000000:
        fail(f"weight {v} is outside 1..2000000")
