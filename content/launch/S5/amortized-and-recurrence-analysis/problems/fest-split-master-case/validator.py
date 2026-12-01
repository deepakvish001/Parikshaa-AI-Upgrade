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
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for q in range(1, t + 1):
    parts = lines[q].split()
    if len(parts) != 3:
        fail(f"line {q + 1}: expected 3 numbers")
    a, b, d = map(int, parts)
    if not 1 <= a <= 10**18:
        fail(f"line {q + 1}: a = {a} is outside 1..10^18")
    if not 2 <= b <= 10**18:
        fail(f"line {q + 1}: b = {b} is outside 2..10^18")
    if not 0 <= d <= 60:
        fail(f"line {q + 1}: d = {d} is outside 0..60")
