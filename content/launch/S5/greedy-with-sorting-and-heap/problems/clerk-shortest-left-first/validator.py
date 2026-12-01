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
    head = lines[pos].split()
    pos += 1
    if len(head) != 1:
        fail(f"day {case + 1}: the first line must be n")
    n = int(head[0])
    if not 1 <= n <= 4 * 10**4:
        fail(f"day {case + 1}: n = {n} is outside 1..4*10^4")
    total += n
    for i in range(n):
        if pos >= len(lines):
            fail(f"day {case + 1}: missing request {i + 1}")
        parts = lines[pos].split()
        pos += 1
        if len(parts) != 2:
            fail(f"day {case + 1}, request {i + 1}: expected r p")
        r, p = map(int, parts)
        if not 0 <= r <= 10**9:
            fail(f"day {case + 1}, request {i + 1}: r = {r} is outside 0..10^9")
        if not 1 <= p <= 10**6:
            fail(f"day {case + 1}, request {i + 1}: p = {p} is outside 1..10^6")
if total > 4 * 10**4:
    fail(f"sum of n = {total} is above 4*10^4")
if pos != len(lines):
    fail("extra lines at the end")
