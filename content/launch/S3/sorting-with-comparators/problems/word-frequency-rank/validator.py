import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 80000:
    fail(f"n = {n} is outside 1..80000")
if len(data) != 1 + n:
    fail(f"expected {1 + n} tokens, got {len(data)}")
for i in range(n):
    w = data[1 + i]
    if not 1 <= len(w) <= 10 or any(c < "a" or c > "z" for c in w):
        fail(f"word {i + 1}: {w!r} is not 1..10 lowercase letters")
