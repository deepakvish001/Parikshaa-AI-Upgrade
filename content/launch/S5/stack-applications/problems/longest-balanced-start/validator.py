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
total = 0
for q in range(1, t + 1):
    s = lines[q]
    if not s:
        fail(f"line {q + 1}: empty string")
    if any(c not in "()[]{}<>" for c in s):
        fail(f"line {q + 1}: a character that is not a bracket")
    total += len(s)
if total > 500000:
    fail(f"total length {total} > 500000")
