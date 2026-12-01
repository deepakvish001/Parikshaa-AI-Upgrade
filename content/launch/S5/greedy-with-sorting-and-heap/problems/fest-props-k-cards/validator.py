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
        fail(f"trip {case + 1}: missing header")
    head = lines[pos].split()
    pos += 1
    if len(head) != 3:
        fail(f"trip {case + 1}: the first line must be n k M")
    n, k, m = map(int, head)
    if not 1 <= n <= 5 * 10**4:
        fail(f"trip {case + 1}: n = {n} is outside 1..5*10^4")
    if not 0 <= k <= n:
        fail(f"trip {case + 1}: k = {k} is outside 0..n")
    if not 0 <= m <= 10**11:
        fail(f"trip {case + 1}: M = {m} is outside 0..10^11")
    total += n
    for i in range(n):
        if pos >= len(lines):
            fail(f"trip {case + 1}: missing prop {i + 1}")
        parts = lines[pos].split()
        pos += 1
        if len(parts) != 2:
            fail(f"trip {case + 1}, prop {i + 1}: expected p c")
        p, c = map(int, parts)
        if not 1 <= c <= p <= 10**6:
            fail(f"trip {case + 1}, prop {i + 1}: need 1 <= c <= p <= 10^6, got {p} {c}")
if total > 5 * 10**4:
    fail(f"sum of n = {total} is above 5*10^4")
if pos != len(lines):
    fail("extra lines at the end")
