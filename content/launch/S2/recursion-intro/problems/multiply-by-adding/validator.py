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
if not 1 <= t <= 500:
    fail(f"t = {t} is outside 1..500")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for q in range(1, t + 1):
    parts = lines[q].split()
    if len(parts) != 2:
        fail(f"line {q + 1}: expected 2 numbers")
    a, b = int(parts[0]), int(parts[1])
    if not 0 <= a <= 10**9:
        fail(f"line {q + 1}: a = {a} is outside 0..10^9")
    if not 0 <= b <= 5000:
        fail(f"line {q + 1}: b = {b} is outside 0..5000")
