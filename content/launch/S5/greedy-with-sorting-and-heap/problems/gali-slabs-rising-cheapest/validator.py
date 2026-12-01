import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read()
if not data.endswith("\n"):
    fail("input must end with a newline")
lines = data.split("\n")
lines.pop()
if not lines:
    fail("empty input")
t = int(lines[0])
if not 1 <= t <= 10**4:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines, got {len(lines)}")
total = 0
for case in range(t):
    head = lines[1 + 2 * case].split()
    if len(head) != 1:
        fail(f"lane {case + 1}: the first line must be n")
    n = int(head[0])
    if not 1 <= n <= 10**5:
        fail(f"lane {case + 1}: n = {n} is outside 1..10^5")
    total += n
    a = lines[2 + 2 * case].split()
    if len(a) != n:
        fail(f"lane {case + 1}: expected {n} heights, got {len(a)}")
    for x in a:
        if not 0 <= int(x) <= 10**6:
            fail(f"lane {case + 1}: height {x} is outside 0..10^6")
if total > 10**5:
    fail(f"sum of n = {total} is above 10^5")
