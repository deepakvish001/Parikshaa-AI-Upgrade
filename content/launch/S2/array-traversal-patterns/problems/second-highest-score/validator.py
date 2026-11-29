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
if len(lines) != 2 * t + 1:
    fail(f"expected {2 * t + 1} lines, got {len(lines)}")
total = 0
for c in range(t):
    n = int(lines[1 + 2 * c])
    if not 1 <= n <= 100000:
        fail(f"test case {c + 1}: n = {n} is outside 1..100000")
    total += n
    row = lines[2 + 2 * c]
    if row != row.strip() or "  " in row:
        fail(f"line {3 + 2 * c}: numbers must be separated by single spaces")
    parts = row.split()
    if len(parts) != n:
        fail(f"test case {c + 1}: expected {n} scores, got {len(parts)}")
    for p in parts:
        v = int(p)
        if not -10**9 <= v <= 10**9:
            fail(f"test case {c + 1}: score {v} is outside -10^9..10^9")
if total > 100000:
    fail(f"sum of n is {total}, more than 100000")
