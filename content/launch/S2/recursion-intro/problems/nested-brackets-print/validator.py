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
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
total = 0
for q in range(1, t + 1):
    parts = lines[q].split()
    if len(parts) != 1:
        fail(f"line {q + 1}: expected 1 number")
    d = int(parts[0])
    if not 0 <= d <= 2000:
        fail(f"line {q + 1}: d = {d} is outside 0..2000")
    total += d
if total > 200000:
    fail(f"the depths add up to {total}, more than 200000")
