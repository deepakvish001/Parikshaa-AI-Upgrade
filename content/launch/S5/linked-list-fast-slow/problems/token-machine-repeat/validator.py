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
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
total = 0
for q in range(t):
    parts = lines[1 + q].split()
    if len(parts) != 3:
        fail(f"line {q + 2}: expected m, c and x0")
    m, c, x = map(int, parts)
    if not 1 <= m <= 10**9:
        fail(f"line {q + 2}: m = {m} is outside 1..10^9")
    if not (0 <= c < m and 0 <= x < m):
        fail(f"line {q + 2}: c and x0 must be in 0..m-1")
    seen = set()
    while x not in seen:
        seen.add(x)
        if total + len(seen) > 200000:
            fail("the total of the first repeating presses is above 2 * 10^5")
        x = (x * x + c) % m
    total += len(seen)
