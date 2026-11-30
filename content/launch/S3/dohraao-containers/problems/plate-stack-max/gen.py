# Args: seed q maxv mode. Prints one test: q, then q commands, each "+ w" (w in 1..maxv,
# maxv <= 10^6) or "-".
# Modes:
#   random - push with probability 0.6, weights anywhere in 1..maxv
#   grow   - only pushes, weights anywhere (the stack reaches q plates)
#   up     - pushes with rising weights mixed with pops: the top plate is often the heaviest
#   down   - pushes with falling weights mixed with pops: the bottom plate stays the heaviest
#   dup    - only a few different weights, so the heaviest weight has many copies
#   saw    - long runs of pushes, then long runs of pops, again and again
#   half   - q/2 pushes first, then pops and pushes alternate (the stack stays tall)
import random
import sys

args = sys.stdin.readline().split()
seed, q, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
pool = [rng.randint(1, maxv) for _ in range(rng.randint(1, 4))]
cmds = []
size = 0
cur = rng.randint(1, maxv)
run_push, run_left = True, 0
for i in range(q):
    if mode == "grow":
        push = True
    elif mode == "saw":
        if run_left == 0:
            run_push = not run_push
            run_left = rng.randint(1, max(1, q // 8))
        run_left -= 1
        push = run_push
    elif mode == "half":
        push = i < q // 2 or (i - q // 2) % 2 == 1
    else:
        push = rng.random() < 0.6
    if not push:
        cmds.append("-")
        size = max(0, size - 1)
        continue
    if mode == "dup":
        w = rng.choice(pool)
    elif mode == "up":
        cur = min(maxv, cur + rng.randint(0, max(1, maxv // 1000)))
        w = cur
    elif mode == "down":
        cur = max(1, cur - rng.randint(0, max(1, maxv // 1000)))
        w = cur
    else:
        w = rng.randint(1, maxv)
    cmds.append(f"+ {w}")
    size += 1
print(q)
print("\n".join(cmds))
