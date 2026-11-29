import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split()
if len(head) != 2:
    fail("line 1: expected n and m")
n, m = int(head[0]), int(head[1])
if not 1 <= n <= 500:
    fail(f"n = {n} is outside 1..500")
if not 1 <= m <= 500:
    fail(f"m = {m} is outside 1..500")
if n * m > 100000:
    fail(f"n * m = {n * m} is over 100000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for k in range(1, n + 1):
    parts = lines[k].split(" ")
    if len(parts) != m:
        fail(f"line {k + 1}: expected {m} numbers separated by single spaces")
    for p in parts:
        if not p.isdigit():
            fail(f"line {k + 1}: {p!r} is not a number")
        v = int(p)
        if not 0 <= v <= 255:
            fail(f"line {k + 1}: {v} is outside 0..255")
