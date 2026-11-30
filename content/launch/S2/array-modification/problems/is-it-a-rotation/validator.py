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
if len(lines) != 1 + 3 * t:
    fail(f"expected {1 + 3 * t} lines, got {len(lines)}")
total = 0
for c in range(t):
    n = int(lines[1 + 3 * c])
    if not 1 <= n <= 2000:
        fail(f"case {c + 1}: n = {n} is outside 1..2000")
    total += n * n
    for which in (2, 3):
        line = lines[3 * c + which]
        parts = line.split()
        if len(parts) != n or line != " ".join(parts):
            fail(f"case {c + 1}: expected {n} numbers with single spaces")
        for p in parts:
            if not 1 <= int(p) <= 1000000:
                fail(f"case {c + 1}: {p} is outside 1..1000000")
if total > 4000000:
    fail(f"the sum of n^2 is {total}, more than 4*10^6")
