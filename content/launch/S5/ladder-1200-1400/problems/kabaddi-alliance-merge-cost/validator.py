import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
if len(lines[0].split()) != 1:
    fail("line 1 must be 'n'")
n = int(lines[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
a = lines[1].split()
if len(a) != n:
    fail(f"expected {n} strengths, got {len(a)}")
for v in a:
    if not 1 <= int(v) <= 1000000:
        fail(f"strength {v} is outside 1..1000000")
