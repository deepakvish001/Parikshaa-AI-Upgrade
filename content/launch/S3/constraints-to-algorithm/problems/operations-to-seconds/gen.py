# Args: seed t mode. Prints one test.
# Modes:
#   small  - c in 1..100, s in 1..20 (easy to check by hand)
#   random - c anywhere in 1..10^18, s anywhere in 1..10^9
#   big    - c in 9 * 10^17..10^18, s in 1..1000 (answers above 2^53: breaks double and int)
#   exact  - c is a multiple of s (the remainder is 0)
#   near   - c is a multiple of s plus or minus 1
import random
import sys

C_MAX, S_MAX = 10 ** 18, 10 ** 9
args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)


def query():
    if mode == "small":
        return rng.randint(1, 100), rng.randint(1, 20)
    if mode == "big":
        return rng.randint(9 * 10 ** 17, C_MAX), rng.randint(1, 1000)
    if mode in ("exact", "near"):
        s = rng.randint(1, S_MAX)
        k = rng.randint(1, C_MAX // s)
        c = k * s
        if mode == "near":
            c = c + rng.choice([-1, 1])
            c = min(max(c, 1), C_MAX)
        return c, s
    return rng.randint(1, C_MAX), rng.randint(1, S_MAX)


lines = [str(t)]
for _ in range(t):
    c, s = query()
    lines.append(f"{c} {s}")
print("\n".join(lines))
