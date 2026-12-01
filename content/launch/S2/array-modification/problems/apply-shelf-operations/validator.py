import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


lines = sys.stdin.read().split("\n")
if lines and lines[-1] == "":
    lines.pop()
if len(lines) < 2:
    fail("expected at least 2 lines")
head = lines[0].split()
if len(head) != 2 or lines[0] != " ".join(head):
    fail("line 1: expected n and q with one space")
n, q = int(head[0]), int(head[1])
if not 1 <= n <= 2000:
    fail(f"n = {n} is outside 1..2000")
if not 1 <= q <= 2000:
    fail(f"q = {q} is outside 1..2000")
if len(lines) != q + 2:
    fail(f"expected {q + 2} lines, got {len(lines)}")
parts = lines[1].split()
if len(parts) != n or lines[1] != " ".join(parts):
    fail(f"line 2: expected {n} numbers with single spaces")
for v in parts:
    if not 1 <= int(v) <= 1000000:
        fail(f"line 2: {v} is outside 1..1000000")
length = n
for k in range(q):
    line = lines[2 + k]
    t = line.split()
    if line != " ".join(t) or not t:
        fail(f"line {k + 3}: bad spacing")
    if t[0] == "I":
        if len(t) != 3:
            fail(f"line {k + 3}: I needs p and x")
        p, x = int(t[1]), int(t[2])
        if not 1 <= p <= length + 1:
            fail(f"line {k + 3}: insert place {p} is outside 1..{length + 1}")
        if not 1 <= x <= 1000000:
            fail(f"line {k + 3}: x = {x} is outside 1..1000000")
        length += 1
    elif t[0] == "D":
        if len(t) != 2:
            fail(f"line {k + 3}: D needs p")
        p = int(t[1])
        if not 1 <= p <= length:
            fail(f"line {k + 3}: delete place {p} is outside 1..{length}")
        length -= 1
    elif t[0] == "R":
        if len(t) != 1:
            fail(f"line {k + 3}: R takes nothing")
    else:
        fail(f"line {k + 3}: unknown operation {t[0]}")
