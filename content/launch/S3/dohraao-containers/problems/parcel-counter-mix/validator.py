import re
import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def parcel(t, what):
    if not re.fullmatch(r"[1-9]\d*", t) or int(t) > 10**9:
        fail(f"{what}: {t!r} is outside 1..10^9")


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n or q")
for name, t in (("n", data[0]), ("q", data[1])):
    if not re.fullmatch(r"[1-9]\d*", t):
        fail(f"{name}: {t!r} is not a positive integer")
n, q = int(data[0]), int(data[1])
if not 1 <= n <= 200000:
    fail(f"n = {n} is outside 1..200000")
if not 1 <= q <= 100000:
    fail(f"q = {q} is outside 1..100000")
if len(data) < 2 + n:
    fail(f"expected {n} starting parcels")
for i in range(n):
    parcel(data[2 + i], f"starting parcel {i + 1}")
p = 2 + n
for i in range(q):
    if p >= len(data):
        fail(f"command {i + 1} is missing")
    cmd = data[p]
    p += 1
    if cmd in ("in", "urgent"):
        if p >= len(data):
            fail(f"command {i + 1}: {cmd} needs a parcel id")
        parcel(data[p], f"command {i + 1}")
        p += 1
    elif cmd not in ("ship", "return", "turn"):
        fail(f"command {i + 1}: unknown command {cmd!r}")
if p != len(data):
    fail(f"expected {p} tokens, got {len(data)}")
