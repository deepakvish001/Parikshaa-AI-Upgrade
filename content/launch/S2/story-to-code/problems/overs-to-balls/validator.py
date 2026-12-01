import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
k = int(lines[0])
if not 1 <= k <= 100000:
    fail(f"k = {k} is outside 1..100000")
if len(lines) != k + 1:
    fail(f"expected {k + 1} lines, got {len(lines)}")
for i in range(1, k + 1):
    parts = lines[i].split()
    if len(parts) != 2:
        fail(f"line {i + 1}: expected 2 numbers")
    o, b = int(parts[0]), int(parts[1])
    if not 0 <= o <= 50:
        fail(f"line {i + 1}: o = {o} is outside 0..50")
    if not 0 <= b <= 5:
        fail(f"line {i + 1}: b = {b} is outside 0..5")
    if o == 0 and b == 0:
        fail(f"line {i + 1}: a spell has at least 1 ball")
