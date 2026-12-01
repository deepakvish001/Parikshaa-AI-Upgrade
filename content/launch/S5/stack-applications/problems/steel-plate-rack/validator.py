import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected cap and q")
cap, q = int(head[0]), int(head[1])
if not 1 <= cap <= 100000:
    fail(f"cap = {cap} is outside 1..100000")
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
for k in range(1, q + 1):
    p = lines[k].split()
    if not p:
        fail(f"line {k + 1}: empty")
    if p[0] == "put":
        if len(p) != 2:
            fail(f"line {k + 1}: put needs one number")
        x = int(p[1])
        if not 1 <= x <= 10**9:
            fail(f"line {k + 1}: plate {x} is outside 1..10^9")
    elif p[0] in ("take", "top"):
        if len(p) != 1:
            fail(f"line {k + 1}: {p[0]} takes no number")
    else:
        fail(f"line {k + 1}: unknown command {p[0]}")
