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
answers = 0
for i in range(q):
    if p >= len(data):
        fail(f"command {i + 1} is missing")
    cmd = data[p]
    p += 1
    if cmd == "join":
        if p >= len(data) or not re.fullmatch(r"[a-z]{1,8}", data[p]):
            fail(f"command {i + 1}: join needs a name of 1 to 8 lowercase letters")
        p += 1
    elif cmd in ("serve", "size"):
        answers += 1
    else:
        fail(f"command {i + 1}: unknown command {cmd!r}")
if p != len(data):
    fail(f"expected {p} tokens, got {len(data)}")
if answers == 0:
    fail("there is no serve or size command")
