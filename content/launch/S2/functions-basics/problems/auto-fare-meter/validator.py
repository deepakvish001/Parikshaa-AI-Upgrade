import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
if lines[0].strip() != lines[0] or not lines[0].isdigit():
    fail("line 1: t must be a plain integer")
t = int(lines[0])
if not 1 <= t <= 50000:
    fail(f"t = {t} is outside 1..50000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for k in range(1, t + 1):
    s = lines[k]
    if not s.isdigit() or str(int(s)) != s:
        fail(f"line {k + 1}: expected one integer km")
    km = int(s)
    if not 1 <= km <= 1000000:
        fail(f"line {k + 1}: km = {km} is outside 1..10^6")
