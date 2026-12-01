import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 3:
    fail(f"expected 3 lines, got {len(lines)}")
if len(lines[0].split()) != 1:
    fail("line 1 must be 'n'")
n = int(lines[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
for name, line in (("t", lines[1]), ("w", lines[2])):
    vals = line.split()
    if len(vals) != n:
        fail(f"expected {n} values of {name}, got {len(vals)}")
    for v in vals:
        if not 1 <= int(v) <= 1000:
            fail(f"{name} value {v} is outside 1..1000")
