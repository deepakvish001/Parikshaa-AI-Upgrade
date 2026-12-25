# Args: seed n k mode. Prints one test. k = 0 picks a random k in 1..n.
# Modes: solvable (start from an all-lit row and press random blocks, so an answer exists; about
#        half of all block starts are pressed), sparse (solvable, few presses), dense (solvable,
#        95 percent of the block starts are pressed: the most work for a code that toggles every diya), random (any row;
#        usually impossible), dark (all diyas off), lit (all on), alt (0101...), tail (a solvable
#        row with one extra dark diya near the end: impossible), last (solvable only if the very
#        last block, starting at n - k, is also pressed).
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "solvable"
rng = random.Random(seed)
if k == 0:
    k = rng.randint(1, n)


def pressed(p):
    d = [1] * n
    diff = [0] * (n + 1)
    for j in range(n - k + 1):
        if rng.random() < p:
            diff[j] ^= 1
            diff[j + k] ^= 1
    cur = 0
    for i in range(n):
        cur ^= diff[i]
        d[i] ^= cur
    return d


if mode == "last":
    d = pressed(0.3)
    cur = [0] * n
    for i in range(n - k, n):
        cur[i] = 1
    # make sure some dark diya needs the press on the last block
    d = [a ^ b for a, b in zip(d, cur)]
elif mode == "solvable":
    d = pressed(0.5)
elif mode == "sparse":
    d = pressed(0.02)
elif mode == "dense":
    d = pressed(0.95)
elif mode == "dark":
    d = [0] * n
elif mode == "lit":
    d = [1] * n
elif mode == "alt":
    d = [i % 2 for i in range(n)]
elif mode == "tail":
    d = pressed(0.5)
    d[n - 1 - rng.randrange(max(1, min(n, k - 1)) if k > 1 else 1)] ^= 1
else:
    d = [rng.randint(0, 1) for _ in range(n)]
print(n, k)
print("".join(map(str, d)))
