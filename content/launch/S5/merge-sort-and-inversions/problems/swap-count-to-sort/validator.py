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
    total += n
    parts = lines[2 + 2 * q].split()
    if len(parts) != n:
        fail(f"test {q + 1}: expected {n} heights, got {len(parts)}")
    for x in parts:
        if not 1 <= int(x) <= 10**6:
            fail(f"test {q + 1}: height {x} is outside 1..10^6")
if total > 100000:
    fail(f"the sum of n is {total}, more than 10^5")
