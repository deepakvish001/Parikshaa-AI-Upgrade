import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
n = int(lines[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
c = lines[1].split()
if len(c) != n:
    fail(f"line 2: expected {n} numbers, got {len(c)}")
total = 0
for x in c:
    v = int(x)
    if not 1 <= v <= 100000:
        fail(f"count {v} is outside 1..100000")
    total += v
if total > 100000:
    fail(f"total plates {total} is more than 100000")
