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
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if not 1 <= k <= 50000:
    fail(f"k = {k} is outside 1..50000")
a = lines[1].split()
if len(a) != n:
    fail(f"line 2: expected {n} tokens, got {len(a)}")
for x in a:
    v = int(x)
    if not 1 <= v <= 10**6:
        fail(f"token {v} is outside 1..10^6")
