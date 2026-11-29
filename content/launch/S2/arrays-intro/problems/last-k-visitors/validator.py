import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
first = lines[0].split()
if len(first) != 2:
    fail("line 1: expected n and k")
n, k = int(first[0]), int(first[1])
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if not 1 <= k <= n:
    fail(f"k = {k} is outside 1..{n}")
values = lines[1].split()
if len(values) != n:
    fail(f"line 2: expected {n} ticket numbers, got {len(values)}")
for p in values:
    v = int(p)
    if not 1 <= v <= 10**6:
        fail(f"line 2: ticket number {v} is outside 1..10^6")
