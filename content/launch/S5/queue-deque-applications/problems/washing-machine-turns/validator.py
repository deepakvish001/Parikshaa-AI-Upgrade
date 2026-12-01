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
    fail("line 1: expected n and s")
n, s = int(head[0]), int(head[1])
if not 1 <= n <= 2000:
    fail(f"n = {n} is outside 1..2000")
if not 1 <= s <= 10**9:
    fail(f"s = {s} is outside 1..10^9")
p = lines[1].split()
if len(p) != n:
    fail(f"line 2: expected {n} numbers")
for x in p:
    if not 1 <= int(x) <= 10**9:
        fail(f"p = {x} is outside 1..10^9")
