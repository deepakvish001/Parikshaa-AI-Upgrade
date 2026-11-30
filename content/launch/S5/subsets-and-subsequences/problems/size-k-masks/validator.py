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
head = lines[0].split(" ")
if len(head) != 2:
    fail("line 1: expected 'n k'")
n, k = int(head[0]), int(head[1])
if not 1 <= n <= 16:
    fail(f"n = {n} is outside 1..16")
if not 1 <= k <= n:
    fail(f"k = {k} is outside 1..n")
names = lines[1].split(" ")
if len(names) != n:
    fail(f"line 2: expected {n} names, got {len(names)}")
for s in names:
    if not re.fullmatch(r"[a-z]{1,5}", s):
        fail(f"name {s!r} is not 1 to 5 lowercase letters")
if len(set(names)) != n:
    fail("names are not distinct")
