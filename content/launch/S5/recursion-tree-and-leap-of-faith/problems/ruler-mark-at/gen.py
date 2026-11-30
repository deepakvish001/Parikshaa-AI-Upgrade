# Args: seed t klo khi [mode]. Prints one test: t queries "k p" with klo <= k <= khi, 1 <= p <= 2^k - 1.
# Modes: random (default, p uniform), near (p is one of 1, 2, middle - 1, middle, middle + 1,
#        2^k - 2, 2^k - 1, kept inside 1..2^k - 1), odd (p odd: the answer is 1 and the recursion
#        goes all the way down to k = 1), high (p = 2^j times an odd number with j large: big answers),
#        mix (a mix of all of these).
import random
import sys

args = sys.stdin.readline().split()
seed, t, klo, khi = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
assert 1 <= klo <= khi <= 60


def pick(k, m):
    last = (1 << k) - 1
    mid = 1 << (k - 1)
    if m == "near":
        p = rng.choice([1, 2, mid - 1, mid, mid + 1, last - 1, last])
        return min(max(p, 1), last)
    if m == "odd":
        return rng.randrange(1, last + 1, 2)
    if m == "high":
        j = rng.randint(max(0, k - 8), k - 1)
        odd_max = last >> j
        odd = rng.randrange(1, odd_max + 1, 2)
        return odd << j
    return rng.randint(1, last)


lines = [str(t)]
for _ in range(t):
    k = rng.randint(klo, khi)
    m = rng.choice(["random", "near", "odd", "high"]) if mode == "mix" else mode
    p = pick(k, m)
    assert 1 <= p <= (1 << k) - 1
    lines.append(f"{k} {p}")
print("\n".join(lines))
