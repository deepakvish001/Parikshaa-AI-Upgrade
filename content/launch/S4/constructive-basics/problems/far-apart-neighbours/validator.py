import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines:
    fail("empty input")
NUM = re.compile(r"[1-9][0-9]*")
if not NUM.fullmatch(lines[0]):
    fail(f"first line {lines[0]!r} is not a positive integer")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
total = 0
for c in range(1, t + 1):
    s = lines[c]
    if not NUM.fullmatch(s):
        fail(f"test {c}: {s!r} is not a positive integer")
    n = int(s)
    if not 1 <= n <= 100000:
        fail(f"test {c}: n = {n} is outside 1..100000")
    total += n
if total > 100000:
    fail(f"the total of n is {total}, more than 100000")
