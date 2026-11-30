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
if not 1 <= q <= 60000:
    fail(f"q = {q} is outside 1..60000")
if len(data) != 1 + 2 * q:
    fail(f"expected {1 + 2 * q} tokens, got {len(data)}")
prints = 0
for k in range(q):
    op, t = data[1 + 2 * k], data[2 + 2 * k]
    if op not in ("add", "sell", "count", "smallest-above"):
        fail(f"line {k + 1}: {op!r} is not add, sell, count or smallest-above")
    if not re.fullmatch(r"[1-9]\d*", t) or int(t) > 10**6:
        fail(f"line {k + 1}: {t!r} is outside 1..10^6")
    if op != "add":
        prints += 1
if prints == 0:
    fail("no line prints anything")
