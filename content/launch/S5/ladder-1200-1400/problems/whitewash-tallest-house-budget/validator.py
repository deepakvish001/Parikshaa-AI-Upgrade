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
    fail("line 1 must be 'n B'")
n, budget = int(head[0]), int(head[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 1 <= budget <= 10 ** 18:
    fail(f"B = {budget} is outside 1..10^18")
h = lines[1].split()
if len(h) != n:
    fail(f"expected {n} heights, got {len(h)}")
for v in h:
    if not 1 <= int(v) <= 10 ** 9:
        fail(f"height {v} is outside 1..10^9")
