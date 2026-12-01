import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
q = int(lines[0])
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
answers = 0
for k in range(1, q + 1):
    p = lines[k].split()
    if not p:
        fail(f"line {k + 1}: empty")
    if p[0] == "add":
        if len(p) != 2:
            fail(f"line {k + 1}: add needs one number")
        w = int(p[1])
        if not 1 <= w <= 10**9:
            fail(f"line {k + 1}: weight {w} is outside 1..10^9")
    elif p[0] in ("sell", "light"):
        if len(p) != 1:
            fail(f"line {k + 1}: {p[0]} takes no number")
        answers += 1
    else:
        fail(f"line {k + 1}: unknown command {p[0]}")
if answers == 0:
    fail("no sell or light command: the output would be empty")
