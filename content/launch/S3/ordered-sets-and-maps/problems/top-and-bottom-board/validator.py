import re
import sys
from collections import Counter


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing q")
if not re.fullmatch(r"[1-9]\d*", data[0]):
    fail(f"q: {data[0]!r} is not a positive integer")
q = int(data[0])
if not 1 <= q <= 40000:
    fail(f"q = {q} is outside 1..40000")
board = Counter()
shows = 0
pos = 1
for k in range(q):
    if pos >= len(data):
        fail(f"operation {k + 1} is missing")
    op = data[pos]
    pos += 1
    if op == "extremes":
        shows += 1
        continue
    if op not in ("add", "remove"):
        fail(f"operation {k + 1}: {op!r} is not add, remove or extremes")
    if pos >= len(data):
        fail(f"operation {k + 1}: value missing")
    t = data[pos]
    pos += 1
    if not re.fullmatch(r"[1-9]\d*", t) or int(t) > 10**9:
        fail(f"operation {k + 1}: {t!r} is outside 1..10^9")
    x = int(t)
    if op == "add":
        board[x] += 1
    else:
        if board[x] == 0:
            fail(f"operation {k + 1}: remove {x}, but {x} is not on the board")
        board[x] -= 1
if pos != len(data):
    fail(f"expected {pos} tokens, got {len(data)}")
if shows == 0:
    fail("there is no extremes operation")
