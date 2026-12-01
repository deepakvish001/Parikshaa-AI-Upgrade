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
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines, got {len(lines)}")
total = 0
for q in range(t):
    parts = lines[1 + 2 * q].split()
    if len(parts) != 1:
        fail(f"line {2 + 2 * q}: expected n")
    n = int(parts[0])
    if n < 1:
        fail(f"shelf {q + 1}: n = {n} is below 1")
    total += n
    if total > 100000:
        fail("the total of all n is above 100000")
    a = lines[2 + 2 * q].split()
    if len(a) != n:
        fail(f"line {3 + 2 * q}: expected {n} weights, got {len(a)}")
    for v in a:
        x = int(v)
        if not 1 <= x <= 10**9:
            fail(f"weight {x} is outside 1..10^9")
