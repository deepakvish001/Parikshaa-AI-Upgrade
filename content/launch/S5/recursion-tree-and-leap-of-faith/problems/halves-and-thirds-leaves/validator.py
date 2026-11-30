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
if not 1 <= t <= 5:
    fail(f"t = {t} is outside 1..5")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
total = 0
for q in range(1, t + 1):
    parts = lines[q].split()
    if len(parts) != 1:
        fail(f"line {q + 1}: expected 1 number")
    n = int(parts[0])
    if not 1 <= n <= 10**8:
        fail(f"line {q + 1}: n = {n} is outside 1..10^8")
    total += n
if total > 10**8:
    fail(f"the sum of n is {total}, more than 10^8")
