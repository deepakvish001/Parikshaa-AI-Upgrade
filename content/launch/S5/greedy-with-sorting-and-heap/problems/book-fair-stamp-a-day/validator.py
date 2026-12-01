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
        fail(f"fair {case + 1}: missing n")
    head = lines[pos].split()
    pos += 1
    if len(head) != 1:
        fail(f"fair {case + 1}: the first line must be n")
    n = int(head[0])
    if not 1 <= n <= 4 * 10**4:
        fail(f"fair {case + 1}: n = {n} is outside 1..4*10^4")
    total += n
    for i in range(n):
        if pos >= len(lines):
            fail(f"fair {case + 1}: missing stall {i + 1}")
        parts = lines[pos].split()
        pos += 1
        if len(parts) != 2:
            fail(f"fair {case + 1}, stall {i + 1}: expected s e")
        s, e = map(int, parts)
        if not 1 <= s <= e <= 10**9:
            fail(f"fair {case + 1}, stall {i + 1}: need 1 <= s <= e <= 10^9, got {s} {e}")
if total > 4 * 10**4:
    fail(f"sum of n = {total} is above 4*10^4")
if pos != len(lines):
    fail("extra lines at the end")
