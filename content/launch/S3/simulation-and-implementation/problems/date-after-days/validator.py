import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


MONTH = [0, 31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31]


def leap(y):
    return y % 4 == 0 and (y % 100 != 0 or y % 400 == 0)


NUM = re.compile(r"0|[1-9]\d*")
lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9]\d*", lines[0]):
    fail("line 1 is not 'q'")
q = int(lines[0])
if not 1 <= q <= 10000:
    fail(f"q = {q} is outside 1..10000")
if len(lines) != q + 1:
    fail(f"expected {q + 1} lines, got {len(lines)}")
for i in range(1, q + 1):
    t = lines[i].split(" ")
    if len(t) != 4 or not all(NUM.fullmatch(x) for x in t):
        fail(f"line {i + 1}: {lines[i]!r} is not 'D M Y d'")
    D, M, Y, d = map(int, t)
    if not 1900 <= Y <= 9999:
        fail(f"line {i + 1}: year {Y} is outside 1900..9999")
    if not 1 <= M <= 12:
        fail(f"line {i + 1}: month {M} is outside 1..12")
    ml = 29 if M == 2 and leap(Y) else MONTH[M]
    if not 1 <= D <= ml:
        fail(f"line {i + 1}: day {D} does not exist in month {M} of {Y}")
    if not 0 <= d <= 10**9:
        fail(f"line {i + 1}: d = {d} is outside 0..10^9")
