# Args: seed n mode. Prints one test: n, then n block weights. Modes:
#   small   - weights 1..10, many ties (the brute checks these)
#   random  - weights 1..10^12
#   mid     - weights 1..10^6 (short numbers, so n = 10^5 stays under 1 MiB)
#   wide    - weights near 1 and near 3 * 10^9: differences pass 2^31, so an int comparator breaks
#   pairs   - every weight appears 2 times, so many smashes end with both blocks gone
#   chain   - powers of 2 and their sums, so smashes leave long runs of small differences
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
B = 10**12
if mode == "small":
    w = [rng.randint(1, 10) for _ in range(n)]
elif mode == "mid":
    w = [rng.randint(1, 10**6) for _ in range(n)]
elif mode == "wide":
    w = [rng.choice([rng.randint(1, 1000), 3 * 10**9 + rng.randint(0, 10**6)]) for _ in range(n)]
elif mode == "pairs":
    half = [rng.randint(1, B) for _ in range(n // 2)]
    w = half + half + ([rng.randint(1, B)] if n % 2 else [])
    rng.shuffle(w)
elif mode == "chain":
    w = [min(B, 2 ** rng.randint(0, 39) + rng.randint(0, 3)) for _ in range(n)]
else:
    w = [rng.randint(1, B) for _ in range(n)]
print(n)
print(" ".join(map(str, w)))
