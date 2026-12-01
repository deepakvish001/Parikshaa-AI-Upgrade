import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
t = int(lines[0])
if not 1 <= t <= 20:
    fail(f"t = {t} is outside 1..20")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for i in range(1, t + 1):
    p = lines[i].split()
    if len(p) != 4:
        fail(f"line {i + 1} must be 'n k S m'")
    n, k, s, m = (int(x) for x in p)
    if not 1 <= k <= n <= 60:
        fail(f"line {i + 1}: need 1 <= k <= n <= 60")
    if not 1 <= s <= 2000:
        fail(f"line {i + 1}: S = {s} is outside 1..2000")
    if not 1 <= m <= 50:
        fail(f"line {i + 1}: m = {m} is outside 1..50")
