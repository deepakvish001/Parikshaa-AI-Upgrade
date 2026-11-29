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
    if len(parts) != 2:
        fail(f"line {k + 1}: expected 2 numbers")
    for p in parts:
        v = int(p)
        if not -2 * 10**9 <= v <= 2 * 10**9:
            fail(f"line {k + 1}: {v} is outside -2*10^9..2*10^9")
