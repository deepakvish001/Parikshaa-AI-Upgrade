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
n = int(lines[0])
if not 1 <= n <= 30000:
    fail(f"n = {n} is outside 1..30000")
if len(lines) != n + 1:
    fail(f"expected {n + 1} lines, got {len(lines)}")
for k in range(1, n + 1):
    m = re.fullmatch(r"([+-]) (\d+) ([a-z]{1,10})", lines[k])
    if not m:
        fail(f"line {k + 1}: expected '+ amount item' or '- amount item' with a lowercase item of 1..10 letters")
    if m.group(2)[0] == "0" or not 1 <= int(m.group(2)) <= 10**9:
        fail(f"line {k + 1}: amount must be 1..10^9 with no leading zeros")
