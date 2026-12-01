import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 1:
    fail(f"expected 1 line, got {len(lines)}")
s = lines[0]
if not 2 <= len(s) <= 400000:
    fail(f"length {len(s)} is outside 2..400000")
depth = 0
for ch in s:
    if ch == "(":
        depth += 1
    elif ch == ")":
        depth -= 1
        if depth < 0:
            fail("a ) closes a box that was never opened")
    else:
        fail("only ( and ) are allowed")
if depth != 0:
    fail("some box is never closed")
