# Args: seed n mode. Prints one test: "n", then a permutation a[1..n] of 1..n (the roll number on each desk).
# Size note: n is at most 10^5, so the input and the output (the n roll numbers again) each stay under 600 KB.
# Modes:
#   random   - a uniform random permutation
#   sorted   - every sheet already on its desk (0 swaps)
#   reversed - n, n - 1, ..., 1 (n // 2 swaps)
#   onecycle - 1 big cycle through every desk (n - 1 swaps, the most possible)
#   rotate   - 2, 3, ..., n, 1: also 1 big cycle, but in the most regular shape
#   pairs    - neighbouring desks swapped in pairs: only 2-cycles (the swap-order trap loops forever here)
#   few      - sorted, then 3 random swaps of 2 desks (only a few sheets are out of place)
#   blocks   - cycles of random length 1 to 6, one after another
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)

if mode == "sorted":
    a = list(range(1, n + 1))
elif mode == "reversed":
    a = list(range(n, 0, -1))
elif mode == "onecycle":
    order = list(range(1, n + 1))
    rng.shuffle(order)
    a = [0] * n
    for k in range(n):
        # desk order[k] holds the roll of the next desk in the cycle
        a[order[k] - 1] = order[(k + 1) % n]
elif mode == "rotate":
    a = list(range(2, n + 1)) + [1]
elif mode == "pairs":
    a = list(range(1, n + 1))
    for i in range(0, n - 1, 2):
        a[i], a[i + 1] = a[i + 1], a[i]
elif mode == "few":
    a = list(range(1, n + 1))
    for _ in range(3):
        x, y = rng.randrange(n), rng.randrange(n)
        a[x], a[y] = a[y], a[x]
elif mode == "blocks":
    a = []
    while len(a) < n:
        size = min(rng.randint(1, 6), n - len(a))
        base = len(a)
        rolls = list(range(base + 1, base + size + 1))
        rot = rolls[1:] + rolls[:1]
        a.extend(rot)
else:
    a = list(range(1, n + 1))
    rng.shuffle(a)
print(n)
print(" ".join(map(str, a)))
