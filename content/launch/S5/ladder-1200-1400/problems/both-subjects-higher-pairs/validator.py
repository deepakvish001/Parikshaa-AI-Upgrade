import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
n = int(lines[0])
if not 1 <= n <= 70000:
    fail(f"n = {n} is outside 1..70000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for i in range(1, n + 1):
    parts = lines[i].split()
    if len(parts) != 2:
        fail(f"line {i + 1}: expected two marks")
    for v in map(int, parts):
        if not 1 <= v <= 99999:
            fail(f"line {i + 1}: mark {v} is outside 1..99999")
