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
        fail(f"day {case + 1}: missing n")
    parts = lines[pos].split()
    pos += 1
    if len(parts) != 1:
        fail(f"day {case + 1}: the first line must be n")
    n = int(parts[0])
    if not 1 <= n <= 10**5:
        fail(f"day {case + 1}: n = {n} is outside 1..10^5")
    total += n
    for j in range(n):
        if pos >= len(lines):
            fail(f"day {case + 1}: missing phone {j + 1}")
        parts = lines[pos].split()
        pos += 1
        if len(parts) != 3:
            fail(f"day {case + 1}, phone {j + 1}: expected a d u")
        a, d, u = map(int, parts)
        if not 0 <= a <= 10**9:
            fail(f"day {case + 1}, phone {j + 1}: a = {a} is outside 0..10^9")
        if not 1 <= d <= 10**6:
            fail(f"day {case + 1}, phone {j + 1}: d = {d} is outside 1..10^6")
        if not 1 <= u <= 10**6:
            fail(f"day {case + 1}, phone {j + 1}: u = {u} is outside 1..10^6")
if total > 10**5:
    fail(f"sum of n = {total} is above 10^5")
if pos != len(lines):
    fail("extra lines at the end")
