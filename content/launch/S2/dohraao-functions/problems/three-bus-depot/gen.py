# Args: seed t lo hi [mode]. Prints one test: t lines of three gaps, each in lo..hi.
# Modes: random (default), coprime (n, n - 1, n - 2 style triples with no common factor: huge answers),
#        shared (each pair shares a different small factor: catches a * b * c / gcd),
#        equal (two or three gaps equal), divides (one gap is a multiple of the others), mixed.
import random
import sys

args = sys.stdin.readline().split()
seed, t, lo, hi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def clamp(v):
    return max(lo, min(hi, v))


def one(kind):
    if kind == "coprime":
        n = rng.randint(max(lo + 2, hi - 2000), hi) if hi - lo >= 4 else hi
        if n % 2 == 0:
            trio = [clamp(n - 1), clamp(n - 2), clamp(n - 3)]
        else:
            trio = [clamp(n), clamp(n - 1), clamp(n - 2)]
    elif kind == "shared":
        x, y, z = rng.sample([2, 3, 5, 7, 11, 13], 3)
        k = rng.randint(1, max(1, hi // (x * y * z)))
        trio = [clamp(x * y * rng.randint(1, max(1, hi // (x * y * 50)))), clamp(y * z * k), clamp(x * z * rng.randint(1, 50))]
    elif kind == "equal":
        v = rng.randint(lo, hi)
        w = rng.randint(lo, hi)
        trio = [v, v, w] if rng.random() < 0.7 else [v, v, v]
    elif kind == "divides":
        v = rng.randint(lo, max(lo, hi // 12))
        trio = [v, clamp(v * rng.randint(1, 3)), clamp(v * rng.choice([4, 6, 12]))]
    else:
        trio = [rng.randint(lo, hi) for _ in range(3)]
    rng.shuffle(trio)
    return trio


lines = [str(t)]
for _ in range(t):
    kind = rng.choice(["random", "coprime", "shared", "equal", "divides"]) if mode == "mixed" else mode
    lines.append(" ".join(map(str, one(kind))))
print("\n".join(lines))
