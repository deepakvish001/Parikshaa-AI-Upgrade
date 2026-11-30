import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


POS = re.compile(r"[1-9]\d*")
data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or q")
if not POS.fullmatch(data[0]) or int(data[0]) > 200000:
    fail(f"n: {data[0]!r} is outside 1..200000")
if not POS.fullmatch(data[1]) or int(data[1]) > 200000:
    fail(f"q: {data[1]!r} is outside 1..200000")
n, q = int(data[0]), int(data[1])
if len(data) < 2 + n:
    fail(f"expected {n} prices, got {len(data) - 2}")
for i in range(n):
    t = data[2 + i]
    if not POS.fullmatch(t) or int(t) > 10**9:
        fail(f"jar {i + 1}: price {t!r} is outside 1..10^9")
pos = 2 + n


def index(t, what):
    if not POS.fullmatch(t) or int(t) > n:
        fail(f"{what} = {t!r} is outside 1..{n}")
    return int(t)


for j in range(q):
    if pos >= len(data):
        fail(f"question {j + 1} is missing")
    kind = data[pos]
    if kind == "1":
        if pos + 1 >= len(data):
            fail(f"question {j + 1}: p is missing")
        index(data[pos + 1], f"question {j + 1}: p")
        pos += 2
    elif kind == "2":
        if pos + 2 >= len(data):
            fail(f"question {j + 1}: l or r is missing")
        l = index(data[pos + 1], f"question {j + 1}: l")
        r = index(data[pos + 2], f"question {j + 1}: r")
        if l > r:
            fail(f"question {j + 1}: l = {l} is greater than r = {r}")
        pos += 3
    else:
        fail(f"question {j + 1}: type {kind!r} is not 1 or 2")
if pos != len(data):
    fail(f"expected {pos} tokens, got {len(data)}")
