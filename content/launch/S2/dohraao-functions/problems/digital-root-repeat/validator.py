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
if not 1 <= t <= 20000:
    fail(f"t = {t} is outside 1..20000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for k in range(1, t + 1):
    parts = lines[k].split()
    if len(parts) != 1:
        fail(f"line {k + 1}: expected 1 number")
    if not parts[0].isdigit() or str(int(parts[0])) != parts[0]:
        fail(f"line {k + 1}: {parts[0]!r} is not a plain non-negative integer")
    n = int(parts[0])
    if not 0 <= n <= 10**18:
        fail(f"line {k + 1}: n = {n} is outside 0..10^18")
