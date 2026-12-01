# Args: seed n k mode. Prints one test: "n k", then n values on 1 line. k is capped at n.
# Modes:
#   random - values from -2*10^9 to 2*10^9
#   small  - values from -5 to 5 (many ties; the brute checks these)
#   neg    - every value negative (every window sum is negative)
#   big    - values from 1500000000 to 2*10^9 (any 2 of them pass 2^31 - 1)
#   wide   - values from -999 to 999 (keeps n = 200000 under 1 MiB)
#   flat   - every value equal (every window ties; the answer starts at 1)
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
k = max(1, min(k, n))
rng = random.Random(seed)
B = 2 * 10**9
if mode == "small":
    a = [rng.randint(-5, 5) for _ in range(n)]
elif mode == "neg":
    a = [rng.randint(-B, -1) for _ in range(n)]
elif mode == "big":
    a = [rng.randint(1500000000, B) for _ in range(n)]
elif mode == "wide":
    a = [rng.randint(-999, 999) for _ in range(n)]
elif mode == "flat":
    v = rng.randint(-999, 999)
    a = [v] * n
else:
    a = [rng.randint(-B, B) for _ in range(n)]
print(n, k)
print(" ".join(map(str, a)))
