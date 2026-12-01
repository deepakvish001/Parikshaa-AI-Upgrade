# Args: seed r c q [mode] [letters]. Prints one test: an r x c grid and q words.
# Modes: mix (default: grid over the first `letters` letters; 40% of the words are real trails, the rest are
#        random words or real trails with one letter changed), trails (every word is a real trail, so YES),
#        same (grid of one letter 'a'; words of a's that end in a letter the grid lacks, or plain a's),
#        tiles (grid of mostly 'a' and some 'b'; words of 3 to 10 a's and b's, many need a cell twice or a
#        diagonal step).
import random
import sys

args = sys.stdin.readline().split()
seed, r, c, q = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "mix"
letters = int(args[5]) if len(args) > 5 else 4
rng = random.Random(seed)
STEPS = [(-1, 0), (1, 0), (0, -1), (0, 1)]
abc = "abcdefghijklmnopqrstuvwxyz"[:letters]
if mode == "same":
    grid = [["a"] * c for _ in range(r)]
elif mode == "tiles":
    grid = [["b" if rng.random() < 0.3 else "a" for _ in range(c)] for _ in range(r)]
else:
    grid = [[rng.choice(abc) for _ in range(c)] for _ in range(r)]


def trail(length):
    # a random walk without repeated cells; it may stop early when it gets stuck
    i, j = rng.randrange(r), rng.randrange(c)
    used = {(i, j)}
    s = grid[i][j]
    while len(s) < length:
        nxt = [(i + a, j + b) for a, b in STEPS if 0 <= i + a < r and 0 <= j + b < c and (i + a, j + b) not in used]
        if not nxt:
            break
        i, j = rng.choice(nxt)
        used.add((i, j))
        s += grid[i][j]
    return s


words = []
for _ in range(q):
    L = rng.randint(1, 10)
    if mode == "trails":
        w = trail(L)
    elif mode == "same":
        w = "a" * L if rng.random() < 0.2 else "a" * (L - 1 if L > 1 else 1) + rng.choice("bz")
        w = w[:10]
    elif mode == "tiles":
        w = "".join(rng.choice("ab") for _ in range(rng.randint(3, 10)))
    else:
        roll = rng.random()
        if roll < 0.4:
            w = trail(L)
        elif roll < 0.7:
            w = list(trail(L))
            w[rng.randrange(len(w))] = rng.choice(abc)
            w = "".join(w)
        else:
            w = "".join(rng.choice(abc) for _ in range(L))
    words.append(w)
print(r, c, q)
for row in grid:
    print("".join(row))
print("\n".join(words))
