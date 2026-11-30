# Args: seed q mode. Prints one test: q commands (push x, pop), |x| <= 2 * 10^9, at least 1 pop.
# Modes:
#   random  - values anywhere in -2*10^9..2*10^9, push and pop about equally often
#   small   - values in -50..50, many repeats
#   extreme - values within 10^6 of -2*10^9, 0 or 2*10^9 (differences overflow a 32-bit int)
#   asc     - pushed values mostly rise, pops now and then
#   desc    - pushed values mostly fall, pops now and then
#   bulk    - the first half pushes, the second half pops (a large heap)
#   empty   - pops are 3 times as common as pushes (EMPTY lines)
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)
M = 2 * 10**9
cur = 0


def value():
    global cur
    if mode == "small":
        return rng.randint(-50, 50)
    if mode == "extreme":
        c = rng.choice((-M, 0, M))
        return max(-M, min(M, c + rng.randint(-10**6, 10**6)))
    if mode in ("asc", "desc"):
        step = rng.randint(0, 2 * M // max(1, q))
        cur = cur + step if mode == "asc" else cur - step
        cur = max(-M, min(M, cur))
        return cur
    return rng.randint(-M, M)


if mode == "asc":
    cur = -M
elif mode == "desc":
    cur = M
cmds = []
for i in range(q):
    r = rng.random()
    if i == q - 1:
        push = False
    elif mode == "bulk":
        push = i < q // 2
    elif mode == "empty":
        push = r < 0.25
    elif mode in ("asc", "desc"):
        push = r < 0.7
    else:
        push = r < 0.55
    cmds.append(f"push {value()}" if push else "pop")
print(q)
print("\n".join(cmds))
