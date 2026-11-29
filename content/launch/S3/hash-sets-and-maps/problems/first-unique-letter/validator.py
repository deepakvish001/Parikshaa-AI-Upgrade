import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if len(data) < 1:
    fail("missing q")
q = int(data[0])
if not 1 <= q <= 10000:
    fail(f"q = {q} is outside 1..10000")
if len(data) != 1 + q:
    fail(f"expected {1 + q} tokens, got {len(data)}")
total = 0
for i in range(q):
    s = data[1 + i]
    if not all("a" <= c <= "z" for c in s):
        fail(f"name {i + 1} has a character outside a..z")
    total += len(s)
if total > 500000:
    fail(f"total length {total} is over 5 * 10^5")
