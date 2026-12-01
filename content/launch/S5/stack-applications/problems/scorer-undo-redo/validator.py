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
for k in range(1, q + 1):
    p = lines[k].split()
    if not p:
        fail(f"line {k + 1}: empty")
    if p[0] == "run":
        if len(p) != 2 or not 0 <= int(p[1]) <= 6:
            fail(f"line {k + 1}: run needs one number 0..6")
    elif p[0] in ("out", "undo", "redo"):
        if len(p) != 1:
            fail(f"line {k + 1}: {p[0]} takes no number")
    else:
        fail(f"line {k + 1}: unknown command {p[0]}")
