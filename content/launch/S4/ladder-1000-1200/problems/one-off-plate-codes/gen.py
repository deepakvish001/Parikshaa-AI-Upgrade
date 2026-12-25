# Args: seed n L alpha mode. Prints one test: "n L", then n codes of length L, 1 per line.
# The symbols are the first alpha of A..Z then 0..9. The args keep n * L <= 5 * 10^5, so the input
# stays under 900 KB (each line is L + 1 bytes).
# Modes:
#   random - every symbol uniform
#   near   - a few base codes, each code is a base with 0, 1 or 2 places changed (many 1-off pairs)
#   dups   - like near, but a third of the codes are exact copies of others (equal pairs)
#   twins  - only 2 symbols, so codes are close and equal codes are common
#   anagram - every code is a shuffle of the same L symbols: codes with the same symbols are never
#             1 place apart (breaks keys that forget which place was hidden)
import random
import sys

args = sys.stdin.readline().split()
seed, n, L, alpha = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
SYM = ("ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789")[:alpha]


def rnd():
    return "".join(rng.choice(SYM) for _ in range(L))


def mutate(c, k):
    c = list(c)
    for p in rng.sample(range(L), min(k, L)):
        c[p] = rng.choice(SYM)
    return "".join(c)


if mode in ("near", "dups"):
    bases = [rnd() for _ in range(max(1, n // 50))]
    codes = []
    for _ in range(n):
        if mode == "dups" and codes and rng.random() < 0.34:
            codes.append(rng.choice(codes))
        else:
            codes.append(mutate(rng.choice(bases), rng.choice([0, 1, 1, 2])))
elif mode == "twins":
    SYM = SYM[:2]
    codes = [rnd() for _ in range(n)]
elif mode == "anagram":
    base = [SYM[i % len(SYM)] for i in range(L)]
    codes = ["".join(rng.sample(base, L)) for _ in range(n)]
else:
    codes = [rnd() for _ in range(n)]
print(n, L)
print("\n".join(codes))
