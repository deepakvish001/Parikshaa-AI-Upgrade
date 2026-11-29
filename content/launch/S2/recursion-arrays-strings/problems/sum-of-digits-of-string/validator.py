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
for k in range(1, t + 1):
    s = lines[k]
    if not 1 <= len(s) <= 5000:
        fail(f"line {k + 1}: length {len(s)} is outside 1..5000")
    if any(c not in "0123456789" for c in s):
        fail(f"line {k + 1}: only the digits 0-9 are allowed")
