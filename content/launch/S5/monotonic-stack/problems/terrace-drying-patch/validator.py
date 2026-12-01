import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
first = lines[0].split()
if len(first) != 2:
    fail("the first line must have n and m")
n, m = int(first[0]), int(first[1])
if not (1 <= n <= 1000 and 1 <= m <= 1000):
    fail(f"n = {n}, m = {m}: each must be in 1..1000")
if n * m > 4 * 10**5:
    fail(f"n * m = {n * m} is above 4 * 10^5")
if len(lines) != 1 + n:
    fail(f"expected {1 + n} lines, got {len(lines)}")
for r in range(n):
    row = lines[1 + r]
    if len(row) != m:
        fail(f"row {r + 1} has length {len(row)}, not {m}")
    if set(row) - set(".#"):
        fail(f"row {r + 1} has a character other than . and #")
