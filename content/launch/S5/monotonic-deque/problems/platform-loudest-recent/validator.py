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
    fail("line 1: expected 'n w'")
n, w = int(head[0]), int(head[1])
if not 1 <= n <= 10**5:
    fail(f"n = {n} is outside 1..10^5")
if not 0 <= w <= 10**7:
    fail(f"w = {w} is outside 0..10^7")
g = lines[1].split()
v = lines[2].split()
if len(g) != n or len(v) != n:
    fail(f"expected {n} gaps and {n} loudness values, got {len(g)} and {len(v)}")
for x in g:
    if not 0 <= int(x) <= 50:
        fail(f"gap {x} is outside 0..50")
for x in v:
    if not 1 <= int(x) <= 120:
        fail(f"loudness {x} is outside 1..120")
