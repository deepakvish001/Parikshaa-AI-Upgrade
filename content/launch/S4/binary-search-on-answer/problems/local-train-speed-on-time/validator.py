import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and H")
if not re.match(r"[1-9][0-9]*$", data[0]):
    fail(f"n = {data[0]!r} is not a positive integer")
n = int(data[0])
if not 1 <= n <= 100000:
    fail(f"n = {n} is outside 1..100000")
if not re.match(r"(0|[1-9][0-9]*)\.[0-9][0-9]$", data[1]):
    fail(f"H = {data[1]!r} must have exactly 2 digits after the point")
whole, frac = data[1].split(".")
hc = int(whole) * 100 + int(frac)
if not 1 <= hc <= 10**11:
    fail(f"H = {data[1]} is outside 0.01..1000000000.00")
if len(data) != 2 + n:
    fail(f"expected {2 + n} tokens, got {len(data)}")
for i in range(n):
    t = data[2 + i]
    if not re.match(r"[1-9][0-9]*$", t):
        fail(f"d[{i + 1}] = {t!r} is not a positive integer")
    if not 1 <= int(t) <= 10**6:
        fail(f"d[{i + 1}] = {t} is outside 1..1000000")
