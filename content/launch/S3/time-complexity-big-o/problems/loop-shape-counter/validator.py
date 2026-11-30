import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing t")
t = int(data[0])
if not 1 <= t <= 100:
    fail(f"t = {t} is outside 1..100")
if len(data) != 1 + 2 * t:
    fail(f"expected {1 + 2 * t} tokens, got {len(data)}")
for q in range(t):
    c, n = data[1 + 2 * q], data[2 + 2 * q]
    if c not in ("A", "B", "C", "D"):
        fail(f"query {q + 1}: shape {c!r} is not A, B, C or D")
    if not n.isdigit():
        fail(f"query {q + 1}: n = {n!r} is not a positive integer")
    n = int(n)
    if not 1 <= n <= 10**9:
        fail(f"query {q + 1}: n = {n} is outside 1..10^9")
