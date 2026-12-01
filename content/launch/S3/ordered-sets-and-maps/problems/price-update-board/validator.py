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
asks = 0


def number(where, lo, hi):
    global pos
    if pos >= len(data):
        fail(f"{where}: missing number")
    t = data[pos]
    pos += 1
    if not re.fullmatch(r"[1-9]\d*", t) or not lo <= int(t) <= hi:
        fail(f"{where}: {t!r} is outside {lo}..{hi}")


for k in range(q):
    if pos >= len(data):
        fail(f"line {k + 1}: missing")
    op = data[pos]
    pos += 1
    if op == "set":
        number(f"line {k + 1} id", 1, 100000)
        number(f"line {k + 1} price", 1, 1000000)
    elif op in ("cheapest", "priciest"):
        asks += 1
    else:
        fail(f"line {k + 1}: {op!r} is not set, cheapest or priciest")
if pos != len(data):
    fail(f"expected {pos} tokens, got {len(data)}")
if asks == 0:
    fail("no cheapest or priciest line")
