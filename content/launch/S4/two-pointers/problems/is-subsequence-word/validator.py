import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


text = sys.stdin.read()
lines = text.split("\n")
if lines and lines[-1] == "":
    lines.pop()
if not lines or not re.fullmatch(r"[1-9][0-9]*", lines[0]):
    fail("first line is not 1 positive integer")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} lines, got {len(lines)}")
total_s = total_p = 0
for k in range(t):
    s, p = lines[1 + 2 * k], lines[2 + 2 * k]
    if not re.fullmatch(r"[a-z]+", s):
        fail(f"test {k + 1}: sign {s[:20]!r} is not 1 or more small letters")
    if not re.fullmatch(r"[a-z]+", p):
        fail(f"test {k + 1}: word {p[:20]!r} is not 1 or more small letters")
    total_s += len(s)
    total_p += len(p)
if total_s > 300000:
    fail(f"total length of the signs is {total_s}, above 300000")
if total_p > 300000:
    fail(f"total length of the words is {total_p}, above 300000")
