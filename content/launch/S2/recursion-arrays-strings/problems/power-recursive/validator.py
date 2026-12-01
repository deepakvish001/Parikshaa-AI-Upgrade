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
if not 1 <= t <= 200:
    fail(f"t = {t} is outside 1..200")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for k in range(1, t + 1):
    parts = lines[k].split(" ")
    if len(parts) != 2:
        fail(f"line {k + 1}: expected two integers b e")
    b, e = int(parts[0]), int(parts[1])
    if not -10**9 <= b <= 10**9:
        fail(f"line {k + 1}: b = {b} is outside -10^9..10^9")
    if not 0 <= e <= 5000:
        fail(f"line {k + 1}: e = {e} is outside 0..5000")
