import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
if not lines[0].isdigit():
    fail("line 1: t must be a plain integer")
t = int(lines[0])
if not 1 <= t <= 20000:
    fail(f"t = {t} is outside 1..20000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for i in range(1, t + 1):
    parts = lines[i].split(" ")
    if len(parts) != 2 or not all(p.isdigit() and str(int(p)) == p for p in parts):
        fail(f"line {i + 1}: expected two integers d k")
    d, k = int(parts[0]), int(parts[1])
    if not 0 <= d <= 6:
        fail(f"line {i + 1}: d = {d} is outside 0..6")
    if not 0 <= k <= 10 ** 18:
        fail(f"line {i + 1}: k = {k} is outside 0..10^18")
