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
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for k in range(1, n + 1):
    row = lines[k]
    if len(row) != m:
        fail(f"line {k + 1}: expected {m} letters, got {len(row)}")
    for ch in row:
        if not "a" <= ch <= "z":
            fail(f"line {k + 1}: {ch!r} is not a lowercase letter")
