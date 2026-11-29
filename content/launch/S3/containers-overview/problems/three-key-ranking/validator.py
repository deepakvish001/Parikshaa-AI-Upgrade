import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 50000:
    fail(f"n = {n} is outside 1..50000")
if len(data) != 1 + 3 * n:
    fail(f"expected {1 + 3 * n} tokens, got {len(data)}")
seen = set()
for i in range(n):
    s, p, name = int(data[1 + 3 * i]), int(data[2 + 3 * i]), data[3 + 3 * i]
    if not 0 <= s <= 12:
        fail(f"team {i + 1}: solved = {s} is outside 0..12")
    if not 0 <= p <= 100000:
        fail(f"team {i + 1}: penalty = {p} is outside 0..100000")
    if not 1 <= len(name) <= 8 or any(c < "a" or c > "z" for c in name):
        fail(f"team {i + 1}: name {name!r} is not 1..8 lowercase letters")
    if name in seen:
        fail(f"team {i + 1}: name {name} appears twice")
    seen.add(name)
