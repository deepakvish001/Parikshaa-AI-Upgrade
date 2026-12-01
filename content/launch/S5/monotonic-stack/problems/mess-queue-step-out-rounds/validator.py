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
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines, got {len(lines)}")
total = 0
for q in range(t):
    n = int(lines[1 + 2 * q])
    if not 1 <= n <= 100000:
        fail(f"test {q + 1}: n = {n} is outside 1..10^5")
    h = list(map(int, lines[2 + 2 * q].split()))
    if len(h) != n:
        fail(f"test {q + 1}: expected {n} heights, got {len(h)}")
    if any(not 1 <= x <= 1000000 for x in h):
        fail(f"test {q + 1}: a height is outside 1..10^6")
    total += n
if total > 100000:
    fail(f"sum of n is {total}, more than 10^5")
