import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 20000:
    fail(f"n = {n} is outside 1..20000")
if len(data) != 1 + 3 * n:
    fail(f"expected {1 + 3 * n} tokens, got {len(data)}")
seen = set()
for i in range(n):
    s, e, name = int(data[1 + 3 * i]), int(data[2 + 3 * i]), data[3 + 3 * i]
    if not -2 * 10**9 <= s <= 2 * 10**9:
        fail(f"event {i + 1}: start = {s} is outside -2*10^9..2*10^9")
    if not -2 * 10**9 <= e <= 2 * 10**9:
        fail(f"event {i + 1}: end = {e} is outside -2*10^9..2*10^9")
    if s > e:
        fail(f"event {i + 1}: start {s} is after end {e}")
    if not 1 <= len(name) <= 8 or any(c < "a" or c > "z" for c in name):
        fail(f"event {i + 1}: name {name!r} is not 1..8 lowercase letters")
    if name in seen:
        fail(f"event {i + 1}: name {name} appears twice")
    seen.add(name)
