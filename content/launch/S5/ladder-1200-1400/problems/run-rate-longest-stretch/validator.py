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
    fail("line 1 must be 'n T'")
n, t = int(head[0]), int(head[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= t <= 100000:
    fail(f"T = {t} is outside 1..100000")
r = lines[1].split()
if len(r) != n:
    fail(f"expected {n} values, got {len(r)}")
for v in r:
    if not 0 <= int(v) <= 100000:
        fail(f"runs {v} are outside 0..100000")
