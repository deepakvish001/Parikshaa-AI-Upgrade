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
        fail(f"trial {case + 1}: missing header")
    head = lines[pos].split()
    pos += 1
    if len(head) != 2:
        fail(f"trial {case + 1}: header must be n k")
    n, k = map(int, head)
    if not 1 <= n <= 10**5:
        fail(f"trial {case + 1}: n = {n} is outside 1..10^5")
    if not 1 <= k <= 10**5:
        fail(f"trial {case + 1}: k = {k} is outside 1..10^5")
    total += n
    for i in range(n):
        if pos >= len(lines):
            fail(f"trial {case + 1}: missing player {i + 1}")
        parts = lines[pos].split()
        pos += 1
        if len(parts) != 2:
            fail(f"trial {case + 1}, player {i + 1}: expected r f")
        r, f = map(int, parts)
        if not 1 <= r <= 10**6:
            fail(f"trial {case + 1}, player {i + 1}: r = {r} is outside 1..10^6")
        if not 1 <= f <= 10**6:
            fail(f"trial {case + 1}, player {i + 1}: f = {f} is outside 1..10^6")
if total > 10**5:
    fail(f"sum of n = {total} is above 10^5")
if pos != len(lines):
    fail("extra lines at the end")
