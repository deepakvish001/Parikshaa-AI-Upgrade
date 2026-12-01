import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
DIGITS = re.compile(r"[0-9]+")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not POS.fullmatch(lines[0]):
    fail("line 1 is not 't'")
t = int(lines[0])
if not 1 <= t <= 10**4:
    fail(f"t = {t} is outside 1..10^4")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines for t = {t}, got {len(lines)}")
total = 0
for c in range(t):
    head, s = lines[1 + 2 * c], lines[2 + 2 * c]
    if not POS.fullmatch(head):
        fail(f"test {c + 1}: {head!r} is not 'n'")
    n = int(head)
    if n > 200000:
        fail(f"test {c + 1}: n = {n} is above 200000")
    total += n
    if total > 200000:
        fail("the sum of n over all tests is above 200000")
    if not DIGITS.fullmatch(s):
        fail(f"test {c + 1}: the code is not a string of digits 0-9")
    if len(s) != n:
        fail(f"test {c + 1}: the code has {len(s)} digits, expected {n}")
