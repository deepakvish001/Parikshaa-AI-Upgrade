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
if not 1 <= t <= 1000:
    fail(f"t = {t} is outside 1..1000")
if len(lines) != 2 * t + 1:
    fail(f"expected {2 * t + 1} lines, got {len(lines)}")
total = 0
for k in range(t):
    n = int(lines[1 + 2 * k])
    if not 1 <= n <= 5000:
        fail(f"array {k + 1}: n = {n} is outside 1..5000")
    total += n
    parts = lines[2 + 2 * k].split(" ")
    if len(parts) != n:
        fail(f"array {k + 1}: expected {n} values separated by single spaces, got {len(parts)}")
    for p in parts:
        v = int(p)
        if not -10 ** 9 <= v <= 10 ** 9:
            fail(f"array {k + 1}: value {v} is outside -10^9..10^9")
if total > 10 ** 5:
    fail(f"the sum of n is {total} > 10^5")
