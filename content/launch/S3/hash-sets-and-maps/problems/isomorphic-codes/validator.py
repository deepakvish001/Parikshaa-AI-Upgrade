import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing q")
q = int(data[0])
if not 1 <= q <= 10000:
    fail(f"q = {q} is outside 1..10000")
if len(data) != 1 + 2 * q:
    fail(f"expected {1 + 2 * q} tokens, got {len(data)}")
total = 0
for j in range(q):
    s, t = data[1 + 2 * j], data[2 + 2 * j]
    for w in (s, t):
        if not 1 <= len(w) <= 100000 or any(c < "a" or c > "z" for c in w):
            fail(f"pair {j + 1}: {w[:20]!r} is not 1..100000 lowercase letters")
    if len(s) != len(t):
        fail(f"pair {j + 1}: lengths {len(s)} and {len(t)} differ")
    total += len(s)
if total > 400000:
    fail(f"the total length {total} is more than 400000")
