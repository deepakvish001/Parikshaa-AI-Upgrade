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
if len(head) != 2:
    fail("line 1: expected n and c")
n, c = int(head[0]), int(head[1])
if not 1 <= n <= 120000:
    fail(f"n = {n} is outside 1..120000")
if not 0 <= c <= 200000:
    fail(f"c = {c} is outside 0..200000")
a = lines[1].split(" ")
if len(a) != n:
    fail(f"line 2: expected {n} levels, got {len(a)}")
for x in a:
    v = int(x)
    if not 0 <= v <= 200000:
        fail(f"level {v} is outside 0..200000")
