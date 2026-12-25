import random
import sys

A = [int(x) if x.lstrip("-").isdigit() else x for x in sys.stdin.readline().split()]
rng = random.Random(A[0])

import string
kind = A[1]


def bag(n, k):
    letters = rng.sample(string.ascii_uppercase, k)
    word = [rng.choice(letters) for _ in range(n)]
    return "".join(word)


def spread(counts):
    letters = rng.sample(string.ascii_uppercase, len(counts))
    word = [c for c, k in zip(letters, counts) for _ in range(k)]
    rng.shuffle(word)
    return "".join(word)


print(A[2])
for _ in range(A[2]):
    if kind == "random":
        print(bag(rng.randint(1, A[3]), rng.randint(1, 4)))
    elif kind == "same":
        print(spread([rng.randint(1, A[3])]))
    elif kind == "distinct":
        print(spread([1] * min(6, rng.randint(1, A[3]))))
    elif kind == "full":
        print(spread([2, 2, 2, 2, 1, 1]))
    elif kind == "mixed":
        print(bag(10, 6 if rng.random() < 0.5 else 3))
    else:
        print(spread(rng.choice([[5, 1, 1, 1, 1, 1], [3, 3, 1, 1, 1, 1], [4, 2, 1, 1, 1, 1]])))
