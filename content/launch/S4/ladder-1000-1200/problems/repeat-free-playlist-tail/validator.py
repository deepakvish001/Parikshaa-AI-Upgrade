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
    fail("first line must be t, a positive integer")
t = int(lines[0])
if not 1 <= t <= 10000:
    fail(f"t = {t} is outside 1..10000")
if len(lines) != 2 * t + 1:
    fail(f"expected {2 * t} lines after t, got {len(lines) - 1}")
total = 0
for c in range(t):
    head = lines[1 + 2 * c]
    if not re.fullmatch(r"[1-9][0-9]*", head):
        fail(f"case {c + 1}: {head!r} is not a positive n")
    n = int(head)
    if n > 200000:
        fail(f"case {c + 1}: n = {n} is more than 200000")
    total += n
    parts = lines[2 + 2 * c].split(" ")
    if len(parts) != n:
        fail(f"case {c + 1}: expected {n} songs, got {len(parts)}")
    for x in parts:
        if not re.fullmatch(r"[1-9][0-9]*", x) or int(x) > 10**9:
            fail(f"case {c + 1}: song {x!r} is not an integer in 1..10^9")
if total > 200000:
    fail(f"the total number of songs {total} is more than 200000")
