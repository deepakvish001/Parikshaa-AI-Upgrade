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
if len(data) != 1 + 2 * q:
    fail(f"expected {1 + 2 * q} tokens, got {len(data)}")
asks = 0
for k in range(q):
    op, t = data[1 + 2 * k], data[2 + 2 * k]
    if op not in ("insert", "erase", "closest"):
        fail(f"line {k + 1}: {op!r} is not insert, erase or closest")
    if not re.fullmatch(r"0|-?[1-9]\d*", t) or not -2 * 10**9 <= int(t) <= 2 * 10**9:
        fail(f"line {k + 1}: {t!r} is outside -2 * 10^9 .. 2 * 10^9")
    if op == "closest":
        asks += 1
if asks == 0:
    fail("there is no closest line")
