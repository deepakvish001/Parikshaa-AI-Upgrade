import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


raw = sys.stdin.read()
lines = raw.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
INT = re.compile(r"[1-9][0-9]*$")
first = lines[0].split(" ")
if len(first) != 2 or not all(INT.match(t) for t in first):
    fail("the first line must be 2 positive integers n and T")
n, T = int(first[0]), int(first[1])
if not 1 <= n <= 4000:
    fail(f"n = {n} is outside 1..4000")
if not 1 <= T <= 3 * 10**9:
    fail(f"T = {T} is outside 1..3000000000")
a = lines[1].split(" ")
if len(a) != n:
    fail(f"expected {n} prices separated by single spaces, got {len(a)}")
for i, t in enumerate(a):
    if not INT.match(t):
        fail(f"price {i + 1} {t!r} is not a positive integer")
    if not 1 <= int(t) <= 10**9:
        fail(f"price {i + 1} = {t} is outside 1..1000000000")
