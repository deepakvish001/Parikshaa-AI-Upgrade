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
    if len(lines[k]) != 1:
        fail(f"line {k + 1}: expected exactly one character")
    if not 33 <= ord(lines[k]) <= 126:
        fail(f"line {k + 1}: code {ord(lines[k])} is outside 33..126")
