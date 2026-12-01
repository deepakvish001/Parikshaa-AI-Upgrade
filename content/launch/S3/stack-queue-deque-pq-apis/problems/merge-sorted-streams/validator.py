import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


INT = re.compile(r"0|-?[1-9]\d*")
data = sys.stdin.read().split()
if not data or not re.fullmatch(r"[1-9]\d*", data[0]):
    fail("m must be a positive integer")
m = int(data[0])
if not 1 <= m <= 100000:
    fail(f"m = {m} is outside 1..100000")
p = 1
total = 0
for i in range(m):
    if p >= len(data) or not re.fullmatch(r"0|[1-9]\d*", data[p]):
        fail(f"list {i + 1}: missing or bad length")
    L = int(data[p])
    p += 1
    total += L
    if total > 100000:
        fail("the total length N is more than 100000")
    if p + L > len(data):
        fail(f"list {i + 1}: expected {L} values")
    prev = None
    for j in range(L):
        t = data[p + j]
        if not INT.fullmatch(t) or not -2 * 10**9 <= int(t) <= 2 * 10**9:
            fail(f"list {i + 1}, value {j + 1} = {t!r} is outside -2 * 10^9 .. 2 * 10^9")
        v = int(t)
        if prev is not None and v < prev:
            fail(f"list {i + 1} is not sorted at value {j + 1}")
        prev = v
    p += L
if total < 1:
    fail("N must be at least 1")
if p != len(data):
    fail(f"expected {p} numbers, got {len(data)}")
