import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing q")
if not re.fullmatch(r"[1-9]\d*", data[0]):
    fail(f"q: {data[0]!r} is not a positive integer")
q = int(data[0])
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
p = 1
length = 0
printed = 0
prints = 0
for i in range(q):
    if p >= len(data):
        fail(f"command {i + 1} is missing")
    cmd = data[p]
    p += 1
    if cmd == "type":
        if p >= len(data) or not re.fullmatch(r"[a-z]", data[p]):
            fail(f"command {i + 1}: type needs 1 lowercase letter")
        p += 1
        length += 1
    elif cmd == "undo":
        length = max(0, length - 1)
    elif cmd == "print":
        prints += 1
        printed += length
    else:
        fail(f"command {i + 1}: unknown command {cmd!r}")
if p != len(data):
    fail(f"expected {p} tokens, got {len(data)}")
if prints == 0:
    fail("there is no print command")
if printed > 400000:
    fail(f"the prints show {printed} letters in total, more than 4 * 10^5")
