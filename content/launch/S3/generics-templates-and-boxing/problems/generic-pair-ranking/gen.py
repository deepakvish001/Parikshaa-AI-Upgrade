# Args: seed n mode. Prints one test.
# Modes: random (any score), ties (few distinct scores, all outside -128..127, so many ties),
# small (scores in -200..200, around the Integer cache), extreme (scores near -2^31 and 2^31 - 1),
# dupnames (names from a small pool, so the same name appears many times).
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
LO, HI = -2 ** 31, 2 ** 31 - 1
LETTERS = "abcdefghijklmnopqrstuvwxyz"


def name():
    if mode == "dupnames":
        return rng.choice(["aman", "amar", "bela", "chand", "dev", "a", "zz"])
    return "".join(rng.choice(LETTERS) for _ in range(rng.randint(1, 10)))


if mode == "ties":
    pool = [rng.choice([1, -1]) * rng.randint(128, HI) for _ in range(max(1, n // 50))]
    pool += [128, -129, HI, LO]

lines = []
for _ in range(n):
    if mode == "ties":
        s = rng.choice(pool)
    elif mode == "small":
        s = rng.randint(-200, 200)
    elif mode == "extreme":
        s = rng.choice([rng.randint(LO, LO + 50), rng.randint(HI - 50, HI)])
    else:
        s = rng.randint(LO, HI)
    lines.append(f"{name()} {s}")
print(n)
print("\n".join(lines))
