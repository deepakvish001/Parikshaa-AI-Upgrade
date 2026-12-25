import random
import sys

# Args: n t top (after seed)    random matches: seed n t top
#       seed MODE               aimed shapes:
#   draws    every match is a draw, so points and names alone decide
#   prefix   names that are prefixes of one another, all tied
#   worth    two wins against many draws, so a win must be worth 3
#   margin   one huge win against several narrow wins

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

if isinstance(A[1], str):
    games = []
    if A[1] == "draws":
        names = ["".join(rng.choice("ab") for _ in range(rng.randint(1, 10))) for _ in range(60)]
        names = sorted(set(names))
        for _ in range(3000):
            a, b = rng.sample(names, 2)
            v = rng.randint(0, 100)
            games.append((a, v, b, v))
    elif A[1] == "prefix":
        names = ["a" * i for i in range(1, 11)] + ["a" * i + "z" for i in range(1, 10)]
        rng.shuffle(names)
        for i, a in enumerate(names):
            games.append((a, 7, names[(i + 1) % len(names)], 7))
    elif A[1] == "worth":
        names = rng.sample(["ant", "bee", "cat", "dog", "eel", "fox", "gnu", "hen", "jay", "koi"], 10)
        for i in range(0, 10, 5):
            w, d, x, y, z = names[i:i + 5]
            games += [(w, 9, x, 1), (w, 8, y, 2)]
            games += [(d, 3, o, 3) for o in (x, y, z, x, y)]
        rng.shuffle(games)
    else:
        names = rng.sample(["ant", "bee", "cat", "dog", "eel", "fox", "gnu", "hen", "jay", "koi"], 6)
        big, small, u, v, x, y = names
        games = [(big, 100, u, 0), (big, 0, v, 1), (small, 2, x, 1), (small, 1, y, 2)]
        games += [(u, 50, x, 50)] * rng.randint(1, 5)
        rng.shuffle(games)
    print(len(games))
    for row in games:
        print(*row)
    sys.exit()

n, t, top = A[1], A[2], A[3]
names = set()
while len(names) < t:
    names.add("".join(rng.choice("abcdefgh") for _ in range(rng.randint(3, 8))))
names = sorted(names)
print(n)
for _ in range(n):
    a, b = rng.sample(names, 2)
    print(a, rng.randint(0, top), b, rng.randint(0, top))
