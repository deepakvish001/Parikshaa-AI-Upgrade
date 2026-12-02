# Args: seed q mode [x]. Prints one test: "q", then q lines with 1 number N each.
# S(k) = 1^3 + 2^3 + ... + k^3 = (k(k+1)/2)^2. The largest k with S(k) <= 10^18 is K = 44720.
# Size note: q is at most 4 * 10^4, so even when every N has 19 digits the test is about 800 KB.
# Modes:
#   digits - N has a random number of digits from 1 to x (x <= 18), then capped to 1..10^18
#   small  - N uniform in 1..x
#   exact  - N is S(k), S(k) - 1 or S(k) + 1 for a random k in 1..x (x <= K)
#   top    - k in K - x .. K, N is S(k) - 1, S(k) or S(k) + 1, plus a few N = 10^18
#   max    - every N is 10^18
import random
import sys

args = sys.stdin.readline().split()
seed, q, mode = int(args[0]), int(args[1]), args[2]
x = int(args[3]) if len(args) > 3 else 18
rng = random.Random(seed)
LIM = 10**18
K = 44720


def S(k):
    t = k * (k + 1) // 2
    return t * t


vals = []
for _ in range(q):
    if mode == "digits":
        d = rng.randint(1, x)
        v = rng.randint(10 ** (d - 1), 10**d - 1)
    elif mode == "small":
        v = rng.randint(1, x)
    elif mode == "exact":
        k = rng.randint(1, x)
        v = S(k) + rng.choice((-1, 0, 1))
    elif mode == "top":
        k = rng.randint(max(1, K - x), K)
        v = S(k) + rng.choice((-1, 0, 1)) if rng.random() < 0.97 else LIM
    else:
        v = LIM
    vals.append(min(max(v, 1), LIM))
print(q)
print("\n".join(map(str, vals)))
