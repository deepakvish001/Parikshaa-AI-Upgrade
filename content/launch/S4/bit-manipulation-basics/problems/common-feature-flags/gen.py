# Args: seed n mode. Prints one test: n, then the n feature masks on 1 line.
# Size note: n is at most 5 * 10^4 and a mask has at most 10 digits, so the largest input is
# about 550 KB.
# Modes:
#   random - every mask uniform in 0..2^30 - 1 (every feature has many users)
#   sparse - each feature is on with a small chance, so many features have exactly 1 user
#   dense  - each feature is on with a high chance, so the AND is often not 0
#   triple - most used features have exactly 3 users, a few have 1 (XOR counts the 3s too)
#   top    - like sparse, but feature 29 always has exactly 1 user
#   short  - masks below 1024 (short numbers), sparse
#   same   - every user has the same mask
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
B = 30


def sparse_masks(bits, k):
    # every feature b in bits gets a random number of users from 0 to k
    a = [0] * n
    for b in bits:
        for i in rng.sample(range(n), rng.randint(0, min(k, n))):
            a[i] |= 1 << b
    return a


if mode == "sparse":
    a = sparse_masks(range(B), 3)
elif mode == "dense":
    a = [sum(1 << b for b in range(B) if rng.random() < 0.97) for _ in range(n)]
    common = rng.getrandbits(B)
    a = [m | common for m in a]
elif mode == "triple":
    a = [0] * n
    for b in range(B):
        k = rng.choice((0, 1, 3, 3, 3, 5))
        for i in rng.sample(range(n), min(k, n)):
            a[i] |= 1 << b
elif mode == "top":
    a = sparse_masks(range(B - 1), 2)
    a[rng.randrange(n)] |= 1 << (B - 1)
elif mode == "short":
    a = sparse_masks(range(10), 2)
elif mode == "same":
    m = rng.getrandbits(B)
    a = [m] * n
else:
    a = [rng.getrandbits(B) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
