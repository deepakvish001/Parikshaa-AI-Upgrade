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
for k in range(1, t + 1):
    parts = lines[k].split(" ")
    if len(parts) != 3:
        fail(f"line {k + 1}: expected three integers b e m")
    b, e, m = map(int, parts)
    if not 0 <= b <= 10**18:
        fail(f"line {k + 1}: b = {b} is outside 0..10^18")
    if not 0 <= e <= 10**18:
        fail(f"line {k + 1}: e = {e} is outside 0..10^18")
    if not 1 <= m <= 10**9:
        fail(f"line {k + 1}: m = {m} is outside 1..10^9")
