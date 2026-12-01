import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected n and m")
n, m = int(head[0]), int(head[1])
if not 1 <= n <= 25000:
    fail(f"n = {n} is outside 1..25000")
if not 1 <= m <= 25000:
    fail(f"m = {m} is outside 1..25000")
g = lines[1].split()
c = lines[2].split()
if len(g) != n:
    fail(f"line 2: expected {n} group sizes")
if len(c) != m:
    fail(f"line 3: expected {m} capacities")
for x in g:
    if not 1 <= int(x) <= 10**9:
        fail(f"group size {x} is outside 1..10^9")
for x in c:
    if not 1 <= int(x) <= 10**14:
        fail(f"capacity {x} is outside 1..10^14")
