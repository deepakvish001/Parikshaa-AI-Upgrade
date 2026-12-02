import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"[1-9][0-9]*")
text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not INT.fullmatch(lines[0]):
    fail("first line must be t")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines, got {len(lines)}")
total = 0
for c in range(t):
    head = lines[1 + 2 * c].split(" ")
    if len(head) != 2 or not all(INT.fullmatch(v) for v in head):
        fail(f"test {c + 1}: first line {lines[1 + 2 * c]!r} is not 2 positive integers")
    n, x = int(head[0]), int(head[1])
    if not 1 <= n <= 200000:
        fail(f"test {c + 1}: n = {n} is outside 1..200000")
    if not 1 <= x <= 10**15:
        fail(f"test {c + 1}: x = {x} is outside 1..10^15")
    total += n
    parts = lines[2 + 2 * c].split(" ")
    if len(parts) != n:
        fail(f"test {c + 1}: expected {n} skills, got {len(parts)}")
    for i, v in enumerate(parts):
        if not INT.fullmatch(v) or int(v) > 10**9:
            fail(f"test {c + 1}, skill {i + 1}: {v!r} is not an integer in 1..10^9")
if total > 200000:
    fail(f"the sum of n is {total}, more than 200000")
