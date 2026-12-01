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
total_k = 0
for case in range(t):
    if pos + 1 >= len(lines):
        fail(f"family {case + 1}: missing lines")
    parts = lines[pos].split()
    if len(parts) != 2:
        fail(f"family {case + 1}: the first line must be n k")
    n, k = map(int, parts)
    if not 1 <= n <= 10**5:
        fail(f"family {case + 1}: n = {n} is outside 1..10^5")
    if not 0 <= k <= 10**5:
        fail(f"family {case + 1}: k = {k} is outside 0..10^5")
    total_n += n
    total_k += k
    vals = lines[pos + 1].split()
    if len(vals) != n:
        fail(f"family {case + 1}: expected {n} bills, got {len(vals)}")
    for v in vals:
        x = int(v)
        if not 1 <= x <= 10**9:
            fail(f"family {case + 1}: bill {x} is outside 1..10^9")
    pos += 2
if total_n > 10**5:
    fail(f"sum of n = {total_n} is above 10^5")
if total_k > 10**5:
    fail(f"sum of k = {total_k} is above 10^5")
if pos != len(lines):
    fail("extra lines at the end")
