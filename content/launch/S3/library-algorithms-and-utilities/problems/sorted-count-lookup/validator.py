import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or q")
for name, tok in (("n", data[0]), ("q", data[1])):
    if not re.fullmatch(r"[1-9]\d*", tok):
        fail(f"{name}: {tok!r} is not a positive integer")
n, q = int(data[0]), int(data[1])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(data) != 2 + n + q:
    fail(f"expected {2 + n + q} numbers, got {len(data)}")
vals = []
for i, tok in enumerate(data[2:]):
    if not re.fullmatch(r"[1-9]\d*", tok):
        fail(f"number {i + 3}: {tok!r} is not a positive integer")
    v = int(tok)
    if v > 10**9:
        fail(f"number {i + 3}: {v} is above 10^9")
    vals.append(v)
a = vals[:n]
for i in range(1, n):
    if a[i] < a[i - 1]:
        fail(f"prices are not sorted: p_{i} = {a[i - 1]} > p_{i + 1} = {a[i]}")
