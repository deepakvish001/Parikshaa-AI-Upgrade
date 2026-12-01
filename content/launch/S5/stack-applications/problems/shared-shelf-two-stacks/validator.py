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
    if len(p) < 2 or p[1] not in ("A", "B"):
        fail(f"line {k + 1}: expected a command and A or B")
    if p[0] == "put":
        if len(p) != 3 or not 1 <= int(p[2]) <= 10**9:
            fail(f"line {k + 1}: put needs one book number 1..10^9")
    elif p[0] == "take":
        if len(p) != 2:
            fail(f"line {k + 1}: take takes no number")
    else:
        fail(f"line {k + 1}: unknown command {p[0]}")
