import sys


def fail(message):
    print(message, file=sys.stderr)
    sys.exit(1)


def is_word(s):
    return 1 <= len(s) <= 8 and all("a" <= c <= "z" for c in s)


data = sys.stdin.read().split()
if not data:
    fail("missing n")
n = int(data[0])
if not 1 <= n <= 40000:
    fail(f"n = {n} is outside 1..40000")
if len(data) != 1 + 3 * n:
    fail(f"expected {1 + 3 * n} tokens, got {len(data)}")
seen = set()
for i in range(n):
    name, team, rating = data[1 + 3 * i], data[2 + 3 * i], int(data[3 + 3 * i])
    if not is_word(name):
        fail(f"player {i + 1}: name {name!r} is not 1..8 lowercase letters")
    if not is_word(team):
        fail(f"player {i + 1}: team {team!r} is not 1..8 lowercase letters")
    if not 0 <= rating <= 3000:
        fail(f"player {i + 1}: rating = {rating} is outside 0..3000")
    if name in seen:
        fail(f"player {i + 1}: name {name} appears twice")
    seen.add(name)
