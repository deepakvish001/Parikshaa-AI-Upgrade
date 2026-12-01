# Args: seed n q [mode]. Prints one test: a rake of n coaches in a random order (as head + next[]),
# then q operations x (0 = behind the engine, else behind coach x, which is already in the rake).
# Modes: random (default), front (about half the x are 0), tail (x is mostly the current last coach),
#        same (every x is one fixed original coach), extra (x is mostly an extra coach added earlier),
#        straight (the rake is 1, 2, ..., n in order, so numbers equal places at the start),
#        line (straight, and every x is the current last coach: the answer is 1, 2, ..., n + q).
import random
import sys

args = sys.stdin.readline().split()
seed, n, q = map(int, args[:3])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

order = list(range(1, n + 1))
if mode not in ("straight", "line"):
    rng.shuffle(order)
nxt = [0] * (n + 1)
for a, b in zip(order, order[1:]):
    nxt[a] = b
head = order[0]
last = order[-1]
fixed = rng.randint(1, n)
xs = []
for k in range(1, q + 1):
    c = n + k
    top = c - 1  # coaches 1..c-1 are in the rake now
    r = rng.random()
    if mode == "front" and r < 0.5:
        x = 0
    elif mode == "line" or (mode == "tail" and r < 0.8):
        x = last
    elif mode == "same":
        x = fixed
    elif mode == "extra" and k > 1 and r < 0.8:
        x = rng.randint(n + 1, top)
    elif r < 0.08:
        x = 0
    else:
        x = rng.randint(1, top)
    if x == last:
        last = c
    xs.append(x)
print(n, q)
print(head)
print(" ".join(map(str, nxt[1:])))
print(" ".join(map(str, xs)))
