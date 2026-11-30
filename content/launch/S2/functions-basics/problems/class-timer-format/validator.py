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
if not 1 <= t <= 50000:
    fail(f"t = {t} is outside 1..50000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for k in range(1, t + 1):
    parts = lines[k].split()
    if len(parts) != 1:
        fail(f"line {k + 1}: expected 1 number")
    m = int(parts[0])
    if not 0 <= m <= 10**6:
        fail(f"line {k + 1}: {m} is outside 0..10^6")
