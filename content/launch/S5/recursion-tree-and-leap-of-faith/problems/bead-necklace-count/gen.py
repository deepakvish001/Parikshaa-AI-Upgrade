# Args: seed t klo khi [mode]. Prints one test: t queries "k p" with k in klo..khi, 1 <= p <= 2^k - 1.
# Modes: random (default, p uniform), mid (p is the middle bead 2^(k-1) or a neighbour),
#        full (p = 2^k - 1, the whole necklace, or one less), edges (p is 1, 2, mid - 1, mid,
#        mid + 1, 2^k - 2 or 2^k - 1), pow (p = 2^j - 1, 2^j or 2^j + 1 for a random j < k:
#        many levels land near a middle), mix (a random choice of the modes above per query),
#        zigzag (p has alternating bits 1010... with a few bits flipped: the search changes side on
#        almost every level, and p and 2^k - 1 - p are odd numbers past 2^53 for big k).
import random
import sys

args = sys.stdin.readline().split()
seed, t, klo, khi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
MODES = ["random", "mid", "full", "edges", "pow"]


def pick(k, m):
    top = (1 << k) - 1
    mid = 1 << (k - 1)
    if m == "mid":
        p = mid + rng.choice([-1, 0, 0, 1])
    elif m == "full":
        p = top - rng.choice([0, 0, 1])
    elif m == "edges":
        p = rng.choice([1, 2, mid - 1, mid, mid + 1, top - 1, top])
    elif m == "pow":
        j = rng.randint(1, k - 1) if k > 1 else 0
        p = (1 << j) + rng.choice([-1, 0, 1])
    elif m == "zigzag":
        p = int("10" * 30, 2) >> (60 - k)
        for _ in range(rng.randint(0, 3)):
            p ^= 1 << rng.randrange(k)
        p += rng.choice([-1, 0, 1])
    else:
        p = rng.randint(1, top)
    return min(max(p, 1), top)


lines = [str(t)]
for _ in range(t):
    k = rng.randint(klo, khi)
    m = rng.choice(MODES) if mode == "mix" else mode
    p = pick(k, m)
    assert 1 <= k <= 60 and 1 <= p <= (1 << k) - 1
    lines.append(f"{k} {p}")
print("\n".join(lines))
