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
    fail("first line is not a positive integer t")
t = int(lines[0])
if not 1 <= t <= 4000:
    fail(f"t = {t} is outside 1..4000")
if len(lines) != 1 + 3 * t:
    fail(f"expected {1 + 3 * t} lines, got {len(lines)}")
for c in range(t):
    a, b, s = lines[1 + 3 * c], lines[2 + 3 * c], lines[3 + 3 * c]
    if not re.fullmatch(r"[1-9][0-9]*", a) or not 1 <= int(a) <= 26:
        fail(f"contest {c + 1}: n {a!r} is not in 1..26")
    n = int(a)
    parts = b.split(" ")
    if len(parts) != n or not all(re.fullmatch(r"[1-9][0-9]*", x) for x in parts):
        fail(f"contest {c + 1}: expected {n} difficulties")
    if not all(800 <= int(x) <= 3500 for x in parts):
        fail(f"contest {c + 1}: a difficulty is outside 800..3500")
    if not re.fullmatch(r"[01]{%d}" % n, s):
        fail(f"contest {c + 1}: the solved string {s!r} is not {n} characters 0 or 1")
