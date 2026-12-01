import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) != 2:
    fail(f"expected 2 lines, got {len(lines)}")
if not re.fullmatch(r"[1-9]\d*", lines[0]):
    fail(f"line 1: {lines[0]!r} is not 'n'")
n = int(lines[0])
if not 1 <= n <= 80000:
    fail(f"n = {n} is outside 1..80000")
t = lines[1].split(" ")
if len(t) != n:
    fail(f"expected {n} order ids, got {len(t)}")
for j, x in enumerate(t, 1):
    if not re.fullmatch(r"\d{1,8}", x):
        fail(f"order {j}: {x!r} is not 1 to 8 digits")
