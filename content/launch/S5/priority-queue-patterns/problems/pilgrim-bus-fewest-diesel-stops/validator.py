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
pos = 1
total = 0
for case in range(t):
    if pos >= len(lines):
        fail(f"trip {case + 1}: missing header line")
    head = lines[pos].split()
    pos += 1
    if len(head) != 3:
        fail(f"trip {case + 1}: header must be n D f")
    n, dist, fuel = map(int, head)
    if not 0 <= n <= 10**5:
        fail(f"trip {case + 1}: n = {n} is outside 0..10^5")
    if not 1 <= dist <= 10**9:
        fail(f"trip {case + 1}: D = {dist} is outside 1..10^9")
    if not 1 <= fuel <= 10**9:
        fail(f"trip {case + 1}: f = {fuel} is outside 1..10^9")
    total += n
    prev = 0
    for i in range(n):
        if pos >= len(lines):
            fail(f"trip {case + 1}: missing pump line {i + 1}")
        parts = lines[pos].split()
        pos += 1
        if len(parts) != 2:
            fail(f"trip {case + 1}, pump {i + 1}: expected x g")
        x, g = map(int, parts)
        if not prev < x < dist:
            fail(f"trip {case + 1}, pump {i + 1}: x = {x} must be > {prev} and < D = {dist}")
        if not 1 <= g <= 10**9:
            fail(f"trip {case + 1}, pump {i + 1}: g = {g} is outside 1..10^9")
        prev = x
if total > 10**5:
    fail(f"sum of n = {total} is above 10^5")
if pos != len(lines):
    fail("extra lines at the end")
