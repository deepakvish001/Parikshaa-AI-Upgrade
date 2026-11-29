import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
t = int(lines[0])
if not 1 <= t <= 1000:
    fail(f"t = {t} is outside 1..1000")
pos = 1
total = 0
for case in range(t):
    if pos >= len(lines):
        fail(f"test {case + 1}: missing n")
    n = int(lines[pos])
    if not 1 <= n <= 10000:
        fail(f"line {pos + 1}: n = {n} is outside 1..10^4")
    total += n
    if total > 30000:
        fail("the sum of n is above 3·10^4")
    pos += 1
    for _ in range(n):
        if pos >= len(lines):
            fail(f"test {case + 1}: expected {n} players")
        m = re.fullmatch(r"([A-Za-z]{1,10}) (\d+) (\d+)", lines[pos])
        if not m:
            fail(f"line {pos + 1}: expected 'name runs wickets' with a name of 1..10 letters")
        runs, wk = int(m.group(2)), int(m.group(3))
        if not 0 <= runs <= 2000 or not 0 <= wk <= 10:
            fail(f"line {pos + 1}: runs must be 0..2000 and wickets 0..10")
        if (len(m.group(2)) > 1 and m.group(2)[0] == "0") or (len(m.group(3)) > 1 and m.group(3)[0] == "0"):
            fail(f"line {pos + 1}: leading zero")
        pos += 1
if pos != len(lines):
    fail(f"expected {pos} lines, got {len(lines)}")
