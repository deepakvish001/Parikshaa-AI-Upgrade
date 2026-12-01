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
if len(head) != 4:
    fail("line 1: expected 'n m a b'")
n, m, a, b = map(int, head)
if not (1 <= n and 1 <= m and n * m <= 2 * 10**5):
    fail(f"n = {n}, m = {m}: need n, m >= 1 and n * m <= 2 * 10^5")
if not 1 <= a <= n:
    fail(f"a = {a} is outside 1..n")
if not 1 <= b <= m:
    fail(f"b = {b} is outside 1..m")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for r in range(n):
    row = lines[1 + r]
    if len(row) != m or any(ch not in "0123456789" for ch in row):
        fail(f"row {r + 1}: expected {m} digits")
