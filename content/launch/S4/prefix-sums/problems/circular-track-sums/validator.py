import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def num(t, lo, hi, what):
    if not t.isdigit():
        fail(f"{what}: {t!r} is not a non-negative integer")
    x = int(t)
    if not lo <= x <= hi:
        fail(f"{what} = {x} is outside {lo}..{hi}")
    return x


data = sys.stdin.read().split()
if len(data) < 2:
    fail("missing n and q")
n = num(data[0], 1, 50000, "n")
q = num(data[1], 1, 30000, "q")
if len(data) != 2 + n + 2 * q:
    fail(f"expected {2 + n + 2 * q} tokens, got {len(data)}")
for i in range(n):
    num(data[2 + i], 0, 10000, f"value of stall {i + 1}")
for j in range(q):
    num(data[2 + n + 2 * j], 1, n, f"query {j + 1} s")
    num(data[3 + n + 2 * j], 0, 10**9, f"query {j + 1} k")
