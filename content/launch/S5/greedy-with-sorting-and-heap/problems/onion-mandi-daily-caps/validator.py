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
if len(lines) != 1 + 3 * t:
    fail(f"expected {1 + 3 * t} lines, got {len(lines)}")
total = 0
for case in range(t):
    head = lines[1 + 3 * case].split()
    if len(head) != 1:
        fail(f"season {case + 1}: the first line must be n")
    n = int(head[0])
    if not 1 <= n <= 5 * 10**4:
        fail(f"season {case + 1}: n = {n} is outside 1..5*10^4")
    total += n
    p = lines[2 + 3 * case].split()
    c = lines[3 + 3 * case].split()
    if len(p) != n or len(c) != n:
        fail(f"season {case + 1}: expected {n} prices and {n} caps")
    for x in p:
        if not 1 <= int(x) <= 10**6:
            fail(f"season {case + 1}: price {x} is outside 1..10^6")
    for x in c:
        if not 1 <= int(x) <= 10**4:
            fail(f"season {case + 1}: cap {x} is outside 1..10^4")
if total > 5 * 10**4:
    fail(f"sum of n = {total} is above 5*10^4")
