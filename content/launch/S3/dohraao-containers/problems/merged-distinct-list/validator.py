import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing m")
if not re.fullmatch(r"[1-9]\d*", data[0]):
    fail(f"m: {data[0]!r} is not a positive integer")
m = int(data[0])
if not 1 <= m <= 10000:
    fail(f"m = {m} is outside 1..10000")
pos, total = 1, 0
for i in range(m):
    if pos >= len(data):
        fail(f"shop {i + 1}: missing c")
    tok = data[pos]
    if not re.fullmatch(r"[1-9]\d*", tok):
        fail(f"shop {i + 1}: c = {tok!r} is not a positive integer")
    c = int(tok)
    total += c
    if total > 60000:
        fail("the lists hold more than 60000 prices in all")
    pos += 1
    if pos + c > len(data):
        fail(f"shop {i + 1}: expected {c} prices")
    for j in range(c):
        t = data[pos + j]
        if not re.fullmatch(r"[1-9]\d*", t) or int(t) > 10**6:
            fail(f"shop {i + 1}, price {j + 1}: {t!r} is outside 1..10^6")
    pos += c
if pos != len(data):
    fail(f"expected {pos} tokens, got {len(data)}")
