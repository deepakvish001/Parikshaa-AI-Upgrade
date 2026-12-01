# Args: seed n q mode. Prints one test: n cards in one list, then q operations.
# The list order is a random order of 1..n (or index order / reverse); buddies are random
# cards or 0. Operations mix val/bud/nxt queries and setval/setbud changes on ids 1..2n.
# Modes:
#   random   - random list order, about 1 in 5 cards has no buddy
#   identity - the list is 1, 2, ..., n in index order
#   reverse  - the list is n, n-1, ..., 1
#   far      - random order, every buddy is far away in the list (many steps for a walk)
#   edits    - most operations change the ORIGINAL, then queries read the copy
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if mode == "identity":
    order = list(range(1, n + 1))
elif mode == "reverse":
    order = list(range(n, 0, -1))
else:
    order = list(range(1, n + 1))
    rng.shuffle(order)
head = order[0]
nxt = [0] * (n + 1)
for i in range(n - 1):
    nxt[order[i]] = order[i + 1]
place = {p: i for i, p in enumerate(order)}
val = [0] + [rng.randint(1, 1000) for _ in range(n)]
bud = [0] * (n + 1)
for p in range(1, n + 1):
    if mode == "far" and n > 1:
        i = place[p]
        j = rng.randint(n // 2, n - 1) if i < n // 2 else rng.randint(0, max(0, n // 2 - 1))
        bud[p] = order[j]
    elif rng.random() < 0.2:
        bud[p] = 0
    else:
        bud[p] = rng.randint(1, n)
ops = []
for _ in range(q):
    r = rng.random()
    if mode == "edits":
        if r < 0.5:
            x = rng.randint(1, n)
            if rng.random() < 0.5:
                ops.append(f"setval {x} {rng.randint(1, 1000)}")
            else:
                ops.append(f"setbud {x} {rng.randint(0, 2 * n)}")
        else:
            x = rng.randint(n + 1, 2 * n)
            ops.append(f"{rng.choice(['val', 'bud', 'nxt'])} {x}")
    else:
        x = rng.randint(1, 2 * n)
        if r < 0.25:
            ops.append(f"val {x}")
        elif r < 0.55:
            ops.append(f"bud {x}")
        elif r < 0.7:
            ops.append(f"nxt {x}")
        elif r < 0.85:
            ops.append(f"setval {x} {rng.randint(1, 1000)}")
        else:
            ops.append(f"setbud {x} {rng.randint(0, 2 * n)}")
print(n, head)
print(" ".join(map(str, val[1:])))
print(" ".join(map(str, nxt[1:])))
print(" ".join(map(str, bud[1:])))
print(q)
print("\n".join(ops))
