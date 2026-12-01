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
sum_n = sum_m = 0
for case in range(t):
    if pos >= len(lines):
        fail(f"day {case + 1}: missing header")
    head = lines[pos].split()
    pos += 1
    if len(head) != 2:
        fail(f"day {case + 1}: header must be n m")
    n, m = map(int, head)
    if not 1 <= n <= 10**5:
        fail(f"day {case + 1}: n = {n} is outside 1..10^5")
    if not 1 <= m <= 10**5:
        fail(f"day {case + 1}: m = {m} is outside 1..10^5")
    sum_n += n
    sum_m += m
    for j in range(n):
        if pos >= len(lines):
            fail(f"day {case + 1}: missing job {j + 1}")
        parts = lines[pos].split()
        pos += 1
        if len(parts) != 2:
            fail(f"day {case + 1}, job {j + 1}: expected s d")
        s, d = map(int, parts)
        if not 0 <= s <= 10**9:
            fail(f"day {case + 1}, job {j + 1}: s = {s} is outside 0..10^9")
        if not 1 <= d <= 10**6:
            fail(f"day {case + 1}, job {j + 1}: d = {d} is outside 1..10^6")
if sum_n > 10**5:
    fail(f"sum of n = {sum_n} is above 10^5")
if sum_m > 10**5:
    fail(f"sum of m = {sum_m} is above 10^5")
if pos != len(lines):
    fail("extra lines at the end")
