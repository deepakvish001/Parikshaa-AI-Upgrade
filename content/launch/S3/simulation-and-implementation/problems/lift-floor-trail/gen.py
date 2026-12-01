# Args: seed total mode. Prints one input: "s b", then b batches ("k", then k levels).
# total is the sum of k over all batches.
# Modes:
#   small  - up to 4 batches of up to 5 levels in 1..12 (the brute checks these)
#   far    - batches that jump between the bottom and the top: the distance passes 2^31
#   dup    - many repeated levels inside a batch
#   many   - many batches of 1 to 3 levels, both sides of the lift
#   wide   - 1 huge batch on both sides of the start
#   random - random batch sizes and levels
#   ones   - total batches of 1 level each, levels 1..999 (the most batches)
#   zigzag - total batches of 1 level, alternating 10^9 and 1 from s = 1 (the largest distance)
import random
import sys

args = sys.stdin.readline().split()
seed, total = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
TOP = 10**9

batches = []
if mode == "ones":
    s = rng.randint(1, 999)
    batches = [[rng.randint(1, 999)] for _ in range(total)]
elif mode == "zigzag":
    s = 1
    batches = [[TOP if i % 2 == 0 else 1] for i in range(total)]
elif mode == "small":
    s = rng.randint(1, 12)
    for _ in range(rng.randint(1, 4)):
        batches.append([rng.randint(1, 12) for _ in range(rng.randint(1, 5))])
else:
    s = rng.randint(1, TOP)
    left = total
    while left > 0:
        if mode == "wide":
            k = left
        elif mode == "many":
            k = min(left, rng.randint(1, 3))
        else:
            k = min(left, rng.randint(1, 40))
        left -= k
        if mode == "far":
            b = [rng.choice([rng.randint(1, 1000), rng.randint(TOP - 1000, TOP)]) for _ in range(k)]
        elif mode == "dup":
            pool = [rng.randint(1, TOP) for _ in range(max(1, k // 4))]
            b = [rng.choice(pool) for _ in range(k)]
        else:
            b = [rng.randint(1, TOP) for _ in range(k)]
        batches.append(b)
out = [f"{s} {len(batches)}"]
for b in batches:
    out.append(str(len(b)))
    out.append(" ".join(map(str, b)))
print("\n".join(out))
