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
    if pos + 1 >= len(lines):
        fail(f"branch {case + 1}: missing lines")
    head = lines[pos].split()
    if len(head) != 2:
        fail(f"branch {case + 1}: header must be n k")
    n, k = map(int, head)
    if not 1 <= k <= n:
        fail(f"branch {case + 1}: need 1 <= k <= n, got n = {n}, k = {k}")
    total += n
    vals = lines[pos + 1].split()
    pos += 2
    if len(vals) != n:
        fail(f"branch {case + 1}: expected {n} flows, got {len(vals)}")
    for v in vals:
        x = int(v)
        if not -2 * 10**9 <= x <= 2 * 10**9:
            fail(f"branch {case + 1}: flow {x} is outside -2 * 10^9..2 * 10^9")
if total > 6 * 10**4:
    fail(f"sum of n = {total} is above 6 * 10^4")
if pos != len(lines):
    fail("extra lines at the end")
