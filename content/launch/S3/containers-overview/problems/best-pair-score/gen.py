# Args: seed n mode. Prints one test.
# Modes: random (scores -10^9..10^9), tie (scores 0..3, many ties at the top), negative (every score below 0),
# prefix (names a, ab, aba, ... so many names are prefixes of others; scores 0..2),
# rising (several names share the top score 10^9 and come in rising alphabetical order, so the first of them wins).
# Names: 1..8 lowercase letters.
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
letters = "abcdefghijklmnopqrstuvwxyz"


def name():
    return "".join(rng.choice(letters) for _ in range(rng.randint(1, 8)))


rows = []
for _ in range(n):
    if mode == "tie":
        rows.append((name(), rng.randint(0, 3)))
    elif mode == "negative":
        rows.append((name(), rng.randint(-10**9, -1)))
    elif mode == "prefix":
        rows.append(("abababab"[: rng.randint(1, 8)], rng.randint(0, 2)))
    else:
        rows.append((name(), rng.randint(-10**9, 10**9 - 1)))
if mode == "rising":
    t = max(1, min(n, n // 10 + 1))
    tied = sorted({name() for _ in range(t)})
    spots = sorted(rng.sample(range(n), len(tied)))
    for spot, nm in zip(spots, tied):
        rows[spot] = (nm, 10**9)
print(n)
print("\n".join(f"{a} {b}" for a, b in rows))
