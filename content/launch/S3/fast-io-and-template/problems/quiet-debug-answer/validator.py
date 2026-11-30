import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"0|-?[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
first = lines[0].split()
if len(first) != 1 or not re.fullmatch(r"[1-9]\d*", first[0]) or int(first[0]) > 10000:
    fail(f"n: {lines[0]!r} is not 1 number in 1..10000")
n = int(first[0])
xs = lines[1].split()
if len(xs) != n:
    fail(f"expected {n} entries, got {len(xs)}")
for i, t in enumerate(xs):
    if not INT.fullmatch(t) or abs(int(t)) > 10**9:
        fail(f"day {i + 1}: entry {t!r} is outside -10^9..10^9")
