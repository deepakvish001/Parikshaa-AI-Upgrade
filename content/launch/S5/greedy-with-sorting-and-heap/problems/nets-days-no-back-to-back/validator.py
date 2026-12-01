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
    if len(head) != 2:
        fail(f"season {case + 1}: the first line must be n k")
    n, k = map(int, head)
    if not 1 <= n <= 10**5:
        fail(f"season {case + 1}: n = {n} is outside 1..10^5")
    if not 1 <= k <= (n + 1) // 2:
        fail(f"season {case + 1}: k = {k} is outside 1..ceil(n/2)")
    total += n
    a = lines[2 + 2 * case].split()
    if len(a) != n:
        fail(f"season {case + 1}: expected {n} numbers, got {len(a)}")
    for x in a:
        if not 1 <= int(x) <= 10**6:
            fail(f"season {case + 1}: points {x} are outside 1..10^6")
if total > 10**5:
    fail(f"sum of n = {total} is above 10^5")
