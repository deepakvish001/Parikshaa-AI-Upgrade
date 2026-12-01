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
        fail(f"evening {case + 1}: missing n")
    parts = lines[pos].split()
    pos += 1
    if len(parts) != 1:
        fail(f"evening {case + 1}: the first line must be n")
    n = int(parts[0])
    if not 1 <= n <= 10**5:
        fail(f"evening {case + 1}: n = {n} is outside 1..10^5")
    total += n
    for i in range(n):
        if pos >= len(lines):
            fail(f"evening {case + 1}: missing friend {i + 1}")
        parts = lines[pos].split()
        pos += 1
        if len(parts) != 2:
            fail(f"evening {case + 1}, friend {i + 1}: expected c e")
        c, e = map(int, parts)
        if not 1 <= c <= 10**9:
            fail(f"evening {case + 1}, friend {i + 1}: c = {c} is outside 1..10^9")
        if not 1 <= e <= 10**9:
            fail(f"evening {case + 1}, friend {i + 1}: e = {e} is outside 1..10^9")
if total > 10**5:
    fail(f"sum of n = {total} is above 10^5")
if pos != len(lines):
    fail("extra lines at the end")
