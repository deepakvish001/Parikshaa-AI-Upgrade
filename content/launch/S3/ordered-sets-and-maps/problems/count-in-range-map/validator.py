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
if not 1 <= q <= 50000:
    fail(f"q = {q} is outside 1..50000")
pos = 1
counts = 0
weights = set()


def number(where):
    global pos
    if pos >= len(data):
        fail(f"{where}: missing number")
    t = data[pos]
    pos += 1
    if not re.fullmatch(r"[1-9]\d*", t) or int(t) > 10**6:
        fail(f"{where}: {t!r} is outside 1..10^6")
    return int(t)


for k in range(q):
    if pos >= len(data):
        fail(f"line {k + 1}: missing")
    op = data[pos]
    pos += 1
    if op == "add":
        weights.add(number(f"line {k + 1} x"))
    elif op == "count":
        l = number(f"line {k + 1} l")
        r = number(f"line {k + 1} r")
        if l > r:
            fail(f"line {k + 1}: l = {l} > r = {r}")
        counts += 1
    else:
        fail(f"line {k + 1}: {op!r} is not add or count")
if pos != len(data):
    fail(f"expected {pos} tokens, got {len(data)}")
if len(weights) > 1000:
    fail(f"{len(weights)} different weights, more than 1000")
if counts == 0:
    fail("no count line")
