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
if not 1 <= t <= 100:
    fail(f"t = {t} is outside 1..100")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
total = 0
for k in range(1, t + 1):
    parts = lines[k].split()
    if len(parts) != 1 or lines[k] != parts[0]:
        fail(f"line {k + 1}: expected exactly one number")
    n = int(parts[0])
    if not 1 <= n <= 5000:
        fail(f"line {k + 1}: n = {n} is outside 1..5000")
    total += n
if total > 50000:
    fail(f"the sum of n is {total}, more than 50000")
