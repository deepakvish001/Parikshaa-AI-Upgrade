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
if len(lines) != 2 * t + 1:
    fail(f"expected {2 * t + 1} lines, got {len(lines)}")
total = 0
for q in range(t):
    n = int(lines[1 + 2 * q])
    if n < 1:
        fail(f"test {q + 1}: n = {n} < 1")
    total += n
    if total > 100000:
        fail("the sum of n is above 10^5")
    a = list(map(int, lines[2 + 2 * q].split()))
    if len(a) != n + 1:
        fail(f"test {q + 1}: expected {n + 1} slips, got {len(a)}")
    count = [0] * (n + 1)
    for x in a:
        if not 1 <= x <= n:
            fail(f"test {q + 1}: roll number {x} is outside 1..n")
        count[x] += 1
    if sum(1 for c in count if c >= 2) != 1:
        fail(f"test {q + 1}: exactly one roll number must appear more than once")
