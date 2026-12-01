import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
INT = re.compile(r"[1-9]\d*")
if len(data) < 2 or not INT.fullmatch(data[0]) or not INT.fullmatch(data[1]):
    fail("the first line must be q and k")
q, k = int(data[0]), int(data[1])
if not 1 <= q <= 200000:
    fail(f"q = {q} is outside 1..200000")
if not 1 <= k <= 200000:
    fail(f"k = {k} is outside 1..200000")
pos = 2
totals = 0
for i in range(q):
    if pos >= len(data):
        fail(f"line {i + 1} is missing")
    op = data[pos]
    if op == "pay":
        if pos + 1 >= len(data) or not INT.fullmatch(data[pos + 1]) or int(data[pos + 1]) > 10**9:
            fail(f"line {i + 1}: pay needs an amount in 1..10^9")
        pos += 2
    elif op in ("undo", "total"):
        totals += op == "total"
        pos += 1
    else:
        fail(f"line {i + 1}: {op!r} is not pay, undo or total")
if pos != len(data):
    fail(f"expected {pos} tokens, got {len(data)}")
if totals == 0:
    fail("there is no total line")
