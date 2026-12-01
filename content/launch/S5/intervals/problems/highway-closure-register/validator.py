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
if not 1 <= q <= 2 * 10**4:
    fail(f"q = {q} is outside 1..2 * 10^4")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
for k in range(1, q + 1):
    p = lines[k].split()
    if not p or p[0] not in ("C", "O", "Q"):
        fail(f"line {k + 1}: expected C, O or Q")
    if p[0] == "Q":
        if len(p) != 2:
            fail(f"line {k + 1}: expected 'Q p'")
        if not 0 <= int(p[1]) <= 10**9:
            fail(f"line {k + 1}: p is outside 0..10^9")
    else:
        if len(p) != 3:
            fail(f"line {k + 1}: expected '{p[0]} l r'")
        l, r = int(p[1]), int(p[2])
        if not 0 <= l < r <= 10**9:
            fail(f"line {k + 1}: need 0 <= l < r <= 10^9, got {l} {r}")
