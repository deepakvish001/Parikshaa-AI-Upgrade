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
    fail(f"t = {t} is outside 1..10000")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines, got {len(lines)}")
total = 0
for i in range(t):
    n = int(lines[1 + 2 * i])
    if not 1 <= n <= 100000:
        fail(f"test {i + 1}: n = {n} is outside 1..10^5")
    s = list(map(int, lines[2 + 2 * i].split()))
    if len(s) != n:
        fail(f"test {i + 1}: expected {n} scores")
    if any(not 1 <= x <= 100000 for x in s):
        fail(f"test {i + 1}: a score is outside 1..10^5")
    total += n
if total > 100000:
    fail(f"the total of n is {total}, above 10^5")
