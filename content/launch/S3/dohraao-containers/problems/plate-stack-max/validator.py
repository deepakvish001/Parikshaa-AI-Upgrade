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
pos = 1
for i in range(q):
    if pos >= len(data):
        fail(f"command {i + 1}: missing")
    tok = data[pos]
    if tok == "+":
        if pos + 1 >= len(data):
            fail(f"command {i + 1}: missing weight")
        w = data[pos + 1]
        if not re.fullmatch(r"[1-9]\d*", w) or int(w) > 10**6:
            fail(f"command {i + 1}: weight {w!r} is outside 1..10^6")
        pos += 2
    elif tok == "-":
        pos += 1
    else:
        fail(f"command {i + 1}: {tok!r} is not + or -")
if pos != len(data):
    fail(f"expected {pos} tokens, got {len(data)}")
