import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
head = lines[0].split(" ")
if len(head) != 3:
    fail("line 1: expected n, g and D")
n, g, dist = map(int, head)
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..10^5")
if not 1 <= g <= 60:
    fail(f"g = {g} is outside 1..60")
if not 1 <= dist <= 100:
    fail(f"D = {dist} is outside 1..100")
p = lines[1].split(" ")
if len(p) != n:
    fail(f"expected {n} paces, got {len(p)}")
for x in p:
    v = int(x)
    if not 1 <= v <= 999999:
        fail(f"pace {v} is outside 1..999999")
