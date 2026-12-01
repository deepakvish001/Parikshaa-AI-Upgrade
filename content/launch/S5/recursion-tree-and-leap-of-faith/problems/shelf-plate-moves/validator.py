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
if not 1 <= t <= 3:
    fail(f"t = {t} is outside 1..3")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
total = 0
for q in range(1, t + 1):
    parts = lines[q].split(" ")
    if len(parts) != 3:
        fail(f"line {q + 1}: expected 'n src dst'")
    n = int(parts[0])
    if not 1 <= n <= 15:
        fail(f"line {q + 1}: n = {n} is outside 1..15")
    src, dst = parts[1], parts[2]
    if src not in ("A", "B", "C") or dst not in ("A", "B", "C"):
        fail(f"line {q + 1}: shelves must be A, B or C")
    if src == dst:
        fail(f"line {q + 1}: src and dst are the same shelf")
    total += 2**n - 1
if total > 40000:
    fail(f"total moves {total} is more than 40000")
