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
if not 1 <= t <= 10:
    fail(f"t = {t} is outside 1..10")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for k in range(1, t + 1):
    parts = lines[k].split()
    if len(parts) != 2:
        fail(f"line {k + 1}: expected 2 numbers")
    y1, y2 = int(parts[0]), int(parts[1])
    if not 1 <= y1 <= y2 <= 10**9:
        fail(f"line {k + 1}: need 1 <= y1 <= y2 <= 10^9, got {y1} {y2}")
    if y2 - y1 > 10**5:
        fail(f"line {k + 1}: y2 - y1 = {y2 - y1} is more than 10^5")
