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
total_n = 0
total_m = 0
for case in range(t):
    if pos >= len(lines):
        fail(f"school {case + 1}: missing n m")
    parts = lines[pos].split()
    pos += 1
    if len(parts) != 2:
        fail(f"school {case + 1}: the first line must be n m")
    n, m = map(int, parts)
    if not 1 <= n <= 10**5:
        fail(f"school {case + 1}: n = {n} is outside 1..10^5")
    if not 1 <= m <= 10**5:
        fail(f"school {case + 1}: m = {m} is outside 1..10^5")
    total_n += n
    total_m += m
    for i in range(n):
        if pos >= len(lines):
            fail(f"school {case + 1}: missing runner {i + 1}")
        parts = lines[pos].split()
        pos += 1
        if len(parts) != 2:
            fail(f"school {case + 1}, runner {i + 1}: expected l r")
        lo, hi = map(int, parts)
        if not 1 <= lo <= hi <= 10**9:
            fail(f"school {case + 1}, runner {i + 1}: need 1 <= l <= r <= 10^9, got {lo} {hi}")
    if pos >= len(lines):
        fail(f"school {case + 1}: missing sizes")
    vals = lines[pos].split()
    pos += 1
    if len(vals) != m:
        fail(f"school {case + 1}: expected {m} sizes, got {len(vals)}")
    for v in vals:
        x = int(v)
        if not 1 <= x <= 10**9:
            fail(f"school {case + 1}: size {x} is outside 1..10^9")
if total_n > 10**5:
    fail(f"sum of n = {total_n} is above 10^5")
if total_m > 10**5:
    fail(f"sum of m = {total_m} is above 10^5")
if pos != len(lines):
    fail("extra lines at the end")
