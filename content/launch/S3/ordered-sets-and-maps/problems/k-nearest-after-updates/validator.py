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
if not 1 <= q <= 40000:
    fail(f"q = {q} is outside 1..40000")
M = 2 * 10**9
INT = re.compile(r"0|-?[1-9]\d*")
pos = 1
asks = 0
total_k = 0
for line in range(1, q + 1):
    if pos >= len(data):
        fail(f"line {line}: missing")
    op = data[pos]
    if op in ("insert", "erase"):
        need = 1
    elif op == "near":
        need = 2
    else:
        fail(f"line {line}: {op!r} is not insert, erase or near")
    vals = data[pos + 1:pos + 1 + need]
    if len(vals) != need:
        fail(f"line {line}: missing numbers")
    for t in vals:
        if not INT.fullmatch(t):
            fail(f"line {line}: {t!r} is not an integer")
    v = int(vals[0])
    if not -M <= v <= M:
        fail(f"line {line}: {v} is outside -2 * 10^9 .. 2 * 10^9")
    if op == "near":
        k = int(vals[1])
        if not 1 <= k <= 40000:
            fail(f"line {line}: k = {k} is outside 1..40000")
        total_k += k
        asks += 1
    pos += 1 + need
if pos != len(data):
    fail(f"expected {pos} tokens, got {len(data)}")
if asks == 0:
    fail("there is no near line")
if total_k > 70000:
    fail(f"the sum of k is {total_k}, more than 70000")
