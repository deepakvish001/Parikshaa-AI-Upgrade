import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

seed, w, p, kind = A[0], A[1], A[2], A[3]
abc = "abcdefghijklmnopqrstuvwxyz"
pool = "".join(rng.sample(abc, 9))


def word(letters, lo, hi):
    return "".join(rng.choice(letters) for _ in range(rng.randint(lo, hi)))


def puzzle(letters):
    return "".join(rng.sample(letters, 7))


puzzles = [puzzle(pool) for _ in range(p)]
if kind == "small":
    words = [word(pool[:8], 1, 6) for _ in range(w)]
elif kind == "solo":
    words = [rng.choice(pool) * rng.randint(1, 3) for _ in range(w)]
elif kind == "long":
    words = [word(rng.sample(pool, 3), 8, 20) for _ in range(w)]
elif kind == "eight":
    words = ["".join(rng.sample(pool, rng.randint(6, 9))) for _ in range(w)]
elif kind == "copies":
    base = [word(pool[:7], 1, 4) for _ in range(3)]
    words = [rng.choice(base) for _ in range(w)]
    puzzles = [puzzle(pool[:8]) for _ in range(p)]
elif kind == "none":
    words = [word("".join(c for c in abc if c not in pool), 1, 5) for _ in range(w)]
elif kind == "full":
    words = [word(pool[:7], 1, 7) for _ in range(w)]
    puzzles = [puzzle(pool[:7]) for _ in range(p)]
elif kind == "wide":
    words = [word(abc, 1, 7) for _ in range(w)]
    puzzles = [puzzle(abc) for _ in range(p)]
else:
    words = [word(pool, 1, 7) for _ in range(w)]
print(len(words), len(puzzles))
for s in words:
    print(s)
for s in puzzles:
    print(s)
