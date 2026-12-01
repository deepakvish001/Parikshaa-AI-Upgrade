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
if not 1 <= t <= 10**4:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines, got {len(lines)}")
total = 0
for q in range(t):
    a = lines[1 + 2 * q].split()
    if len(a) != 1:
        fail(f"test {q + 1}: the n line must have one number")
    n = int(a[0])
    if n < 1:
        fail(f"test {q + 1}: n = {n} < 1")
    total += n
    if total > 10**5:
        fail("the sum of n is above 10^5")
    h = lines[2 + 2 * q].split()
    if len(h) != n:
        fail(f"test {q + 1}: expected {n} heights, got {len(h)}")
    for x in h:
        v = int(x)
        if not 0 <= v <= 10**6:
            fail(f"test {q + 1}: height {v} is outside 0..10^6")
