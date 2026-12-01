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
if not 1 <= t <= 20:
    fail(f"t = {t} is outside 1..20")
if len(lines) != t + 1:
    fail(f"expected {t + 1} lines, got {len(lines)}")
for i in range(1, t + 1):
    parts = lines[i].split(" ")
    if len(parts) != 2 or not all(re.fullmatch(r"[1-9][0-9]*", x) for x in parts):
        fail(f"line {i + 1}: {lines[i]!r} is not 2 positive integers")
    L, R = int(parts[0]), int(parts[1])
    if not 1 <= L <= R <= 10**12:
        fail(f"line {i + 1}: need 1 <= L <= R <= 10^12, got {L} {R}")
    if R - L > 10**6:
        fail(f"line {i + 1}: R - L = {R - L} is above 10^6")
