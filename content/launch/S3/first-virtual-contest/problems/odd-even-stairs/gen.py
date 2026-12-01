# Args: seed t mode. Prints one input: t, then t lines "n k".
# Modes:
#   small    - n and k up to 30, any pair (the brute checks these)
#   mixed    - n and k up to 10^9: half the pairs inside k..3k with the right parity
#   overflow - k above 7.2 * 10^8 and n in k..3k with the right parity (3 * k does not fit in int)
#   parity   - n inside k..3k but with the wrong parity: always NO
#   border   - n near k and near 3k: k - 1, k, k + 1, 3k - 1, 3k, 3k + 1, 3k + 2 (kept in 1..10^9)
import random
import sys

args = sys.stdin.readline().split()
seed, t = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "mixed"
rng = random.Random(seed)
LIM = 10**9
pairs = []
while len(pairs) < t:
    if mode == "small":
        n, k = rng.randint(1, 30), rng.randint(1, 30)
    elif mode == "overflow":
        k = rng.randint(720000000, LIM)
        n = k + 2 * rng.randint(0, (LIM - k) // 2)
    elif mode == "parity":
        k = rng.randint(1, LIM // 3)
        n = k + 2 * rng.randint(0, k - 1) + 1
    elif mode == "border":
        k = rng.randint(1, LIM // 3) if rng.random() < 0.8 else rng.randint(1, 50)
        n = rng.choice([k - 1, k, k + 1, 3 * k - 1, 3 * k, 3 * k + 1, 3 * k + 2])
    else:
        k = rng.randint(1, LIM)
        if rng.random() < 0.5:
            n = k + 2 * rng.randint(0, min(k, (LIM - k) // 2))
        else:
            n = rng.randint(1, LIM)
    if 1 <= n <= LIM and 1 <= k <= LIM:
        pairs.append((n, k))
print(t)
print("\n".join(f"{n} {k}" for n, k in pairs))
