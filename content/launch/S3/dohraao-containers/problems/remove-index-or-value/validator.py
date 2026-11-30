import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
INT = re.compile(r"0|[1-9]\d*")
if len(data) < 2 or not INT.fullmatch(data[0]) or not INT.fullmatch(data[1]):
    fail("the first line must be n and q")
n, q = int(data[0]), int(data[1])
if not 1 <= n <= 5000:
    fail(f"n = {n} is outside 1..5000")
if not 1 <= q <= 5000:
    fail(f"q = {q} is outside 1..5000")
if len(data) != 2 + n + 2 * q:
    fail(f"expected {2 + n + 2 * q} tokens, got {len(data)}")
a = []
for j in range(n):
    t = data[2 + j]
    if not INT.fullmatch(t) or int(t) > 10**6:
        fail(f"value {j + 1}: {t!r} is outside 0..10^6")
    a.append(int(t))
pos = 2 + n
for k in range(q):
    op, t = data[pos], data[pos + 1]
    pos += 2
    if not INT.fullmatch(t) or int(t) > 10**6:
        fail(f"command {k + 1}: {t!r} is outside 0..10^6")
    x = int(t)
    if op == "drop-at":
        if not 1 <= x <= len(a):
            fail(f"command {k + 1}: drop-at {x} but the list has {len(a)} elements")
        a.pop(x - 1)
    elif op == "drop-value":
        if x in a:
            a.remove(x)
    else:
        fail(f"command {k + 1}: {op!r} is not drop-at or drop-value")
