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
if len(lines) != 2 * t + 1:
    fail(f"expected {2 * t + 1} lines, got {len(lines)}")
total_n = 0
for case in range(t):
    head = lines[1 + 2 * case].split()
    if len(head) != 1:
        fail(f"line {2 + 2 * case}: expected one number n")
    n = int(head[0])
    if n < 1:
        fail(f"line {2 + 2 * case}: n = {n} must be at least 1")
    total_n += n
    if total_n > 200000:
        fail("the sum of n is above 200000")
    row = lines[2 + 2 * case]
    if row != row.strip() or "  " in row:
        fail(f"line {3 + 2 * case}: numbers must be separated by single spaces")
    parts = row.split()
    if len(parts) != n:
        fail(f"line {3 + 2 * case}: expected {n} card numbers, got {len(parts)}")
    for p in parts:
        v = int(p)
        if not 1 <= v <= 1000000:
            fail(f"line {3 + 2 * case}: card {v} is outside 1..10^6")
