# Args: seed q mode. Prints one input: "c q", then q register lines ("A t" or "L x t").
# Cars are numbered 1, 2, 3, ... in the order of their A lines. An L line names a car that
# has arrived and has not left yet. Times never go down.
# Modes:
#   small  - q up to 14, c from 1 to 3, times 1..6 (many lines share a second; the brute checks these)
#   ties   - a full lot where a leave and a new arrival often share a second
#   giveup - long waiting lines and many waiting cars that give up
#   end    - most cars are still waiting when the register ends
#   random - random mix
#   big    - huge times near 10^9, large c
import random
import sys

args = sys.stdin.readline().split()
seed, q = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)

if mode == "small":
    q = rng.randint(1, 14)
    c = rng.randint(1, 3)
elif mode == "big":
    c = rng.randint(q // 8, q // 3)
else:
    c = rng.randint(1, max(1, min(50, q // 20)))

p_leave = {"small": 0.45, "ties": 0.5, "giveup": 0.5, "end": 0.25, "random": 0.45, "big": 0.45}[mode]
t = rng.randint(1, 3) if mode != "big" else 10**9 - 2 * q
present = []      # cars that arrived and have not left
pos = {}          # car -> index in present
cars = 0
lines = []
parked = set()
waiting = []      # only used by the giveup mode to pick waiting cars


def remove(x):
    i = pos.pop(x)
    last = present.pop()
    if last != x:
        present[i] = last
        pos[last] = i


for _ in range(q):
    if mode == "small":
        t += rng.choice([0, 0, 1, 1, 2])
    elif mode == "ties":
        t += rng.choice([0, 0, 0, 1])
    elif mode == "big":
        t += rng.choice([0, 1, 2])
    else:
        t += rng.choice([0, 1, 3, 7])
    t = min(t, 10**9)
    if present and rng.random() < p_leave:
        if mode == "giveup" and rng.random() < 0.7 and len(present) > c:
            # pick one of the most recent arrivals: they are most likely still waiting
            x = present[rng.randrange(max(0, len(present) - 3 * c), len(present))]
        else:
            x = present[rng.randrange(len(present))]
        remove(x)
        lines.append(f"L {x} {t}")
    else:
        cars += 1
        pos[cars] = len(present)
        present.append(cars)
        lines.append(f"A {t}")
print(c, q)
print("\n".join(lines))
