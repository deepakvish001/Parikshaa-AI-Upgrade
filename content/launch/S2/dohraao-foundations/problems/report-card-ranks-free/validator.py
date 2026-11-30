import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
if not lines[0].isdigit():
    fail("line 1: expected n")
n = int(lines[0])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
parts = lines[1].split(" ")
if len(parts) != n:
    fail(f"line 2: expected {n} marks separated by single spaces")
for p in parts:
    if not p.isdigit() or (len(p) > 1 and p[0] == "0"):
        fail(f"line 2: {p!r} is not a plain integer")
    if int(p) > 100:
        fail(f"line 2: mark {p} is above 100")
