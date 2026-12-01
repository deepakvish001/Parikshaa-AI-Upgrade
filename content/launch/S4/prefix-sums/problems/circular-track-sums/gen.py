# Args: seed n q mode. Prints one test: "n q", the n stall values, then q lines "s k".
# Size: at n = 5 * 10^4 values of up to 5 digits and q = 3 * 10^4 queries "s k" with k up to 10 digits, the
# largest input is about 810 KB, under the 900 KB cap.
# Modes:
#   small  - values 0..9, k from 0 to 3n (the brute checks these)
#   random - values 0..10^4, k from 0 to 10^9
#   wrap   - every query's last partial lap crosses from stall n back to stall 1
#   exact  - every k is a multiple of n (0 included), so the partial lap is empty
#   edges  - k is a multiple of n, or 1 more, or 1 less, and s is 1 or n
#   max    - every value 10^4 and k close to 10^9: the largest answers, and the most work for a walk
#   zeros  - most values are 0
#   int    - n small, values large, k large: laps * total passes 2^31 - 1 but k % n is small
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
TOPV, TOPK = 10**4, 10**9

if mode == "small":
    v = [rng.randint(0, 9) for _ in range(n)]
elif mode == "max":
    v = [TOPV] * n
elif mode == "zeros":
    v = [0 if rng.random() < 0.8 else rng.randint(1, TOPV) for _ in range(n)]
elif mode == "int":
    v = [rng.randint(TOPV - 500, TOPV) for _ in range(n)]
else:
    v = [rng.randint(0, TOPV) for _ in range(n)]

qs = []
for _ in range(q):
    s = rng.randint(1, n)
    if mode == "small":
        k = rng.randint(0, 3 * n)
    elif mode == "wrap":
        laps = rng.randint(0, TOPK // n - 1)
        if n < 3:
            s, rem = n, n - 1   # with 1 or 2 stalls a partial lap cannot cross stall n
        else:
            s = rng.randint(3, n)
            rem = rng.randint(n - s + 2, n - 1)
        k = laps * n + rem
    elif mode == "exact":
        k = rng.randint(0, TOPK // n) * n
    elif mode == "edges":
        s = rng.choice([1, n])
        k = rng.randint(0, TOPK // n - 1) * n + rng.choice([0, 1, n - 1])
        k = max(0, min(TOPK, k))
    elif mode == "max":
        k = rng.randint(TOPK - 10**6, TOPK)
    elif mode == "int":
        k = rng.randint(TOPK // 2, TOPK)
    else:
        k = rng.randint(0, TOPK)
    qs.append(f"{s} {k}")
print(f"{n} {q}\n{' '.join(map(str, v))}\n" + "\n".join(qs))
