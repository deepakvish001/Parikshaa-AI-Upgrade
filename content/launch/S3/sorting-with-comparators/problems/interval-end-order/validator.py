import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 40000:
    fail(f"n = {n} is outside 1..40000")
if len(data) != 1 + 2 * n:
    fail(f"expected {1 + 2 * n} numbers, got {len(data)}")
for i in range(n):
    l, r = int(data[1 + 2 * i]), int(data[2 + 2 * i])
    if not -2 * 10**9 <= l <= 2 * 10**9:
        fail(f"window {i + 1}: l = {l} is outside -2*10^9..2*10^9")
    if not -2 * 10**9 <= r <= 2 * 10**9:
        fail(f"window {i + 1}: r = {r} is outside -2*10^9..2*10^9")
    if l > r:
        fail(f"window {i + 1}: l = {l} is greater than r = {r}")
