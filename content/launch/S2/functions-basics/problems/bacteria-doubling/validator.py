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
        if not p.isdigit() or (len(p) > 1 and p[0] == "0"):
            fail(f"line {k + 1}: {p!r} is not a whole number without leading zeros")
    s, h = int(parts[0]), int(parts[1])
    if not 1 <= s <= 10**18:
        fail(f"line {k + 1}: s = {s} is outside 1..10^18")
    if not 0 <= h <= 59:
        fail(f"line {k + 1}: h = {h} is outside 0..59")
    if s * 2**h > 10**18:
        fail(f"line {k + 1}: s * 2^h = {s * 2**h} is more than 10^18")
