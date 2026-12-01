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
    fail("line 1: expected 'x y'")
x, y = int(head[0]), int(head[1])
if not (1 <= x <= 10**9 and 1 <= y <= 10**9):
    fail("x and y must be in 1..10^9")
s = lines[1]
if not 1 <= len(s) <= 5 * 10**5:
    fail(f"strip length {len(s)} is outside 1..5 * 10^5")
if set(s) - set("RGYB"):
    fail("the strip may only have the letters R, G, Y, B")
