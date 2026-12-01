import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
head = lines[0].split()
if len(head) != 3:
    fail("line 1: expected d1 d2 t")
d1, d2, t = int(head[0]), int(head[1]), int(head[2])
if not (1 <= d1 <= 9 and 1 <= d2 <= 9) or d1 == d2:
    fail("the digits must be two different digits 1..9")
if not 1 <= t <= 40000:
    fail(f"t = {t} is outside 1..40000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for i in range(1, t + 1):
    parts = lines[i].split()
    if len(parts) != 1 or not 1 <= int(parts[0]) <= 100000:
        fail(f"line {i + 1}: k must be one number in 1..100000")
