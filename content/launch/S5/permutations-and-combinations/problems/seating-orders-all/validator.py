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
if not re.fullmatch(r"[1-9]", lines[0]):
    fail("line 1: expected n")
n = int(lines[0])
if not 1 <= n <= 8:
    fail(f"n = {n} is outside 1..8")
names = lines[1].split(" ")
if len(names) != n:
    fail(f"line 2: expected {n} names, got {len(names)}")
for s in names:
    if not re.fullmatch(r"[a-z]{1,4}", s):
        fail(f"name {s!r} is not 1 to 4 lowercase letters")
if len(set(names)) != n:
    fail("names are not distinct")
if n == 8 and sum(map(len, names)) > 14:
    fail("n = 8 but the names have more than 14 letters in all")
