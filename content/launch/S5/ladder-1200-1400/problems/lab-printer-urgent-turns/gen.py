# Args: seed n maxu mode. Prints one test: n and n urgencies in 1..maxu.
# Modes:
#   random  any urgencies
#   rising  urgencies mostly grow along the queue (the printer has to go round and round)
#   few     only a few different urgencies (many ties, printed in circle order)
#   same    all urgencies equal (printed in queue order)
#   zigzag  high and low urgencies alternate
#   distinct all urgencies different, shuffled (n levels: scanning the whole line per level is slow)
#   levels  about 300 urgencies spread at random (each level starts in the middle and wraps round)
#   spike   all equal except one more urgent job in the middle (the circle starts just after it)
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxu = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
if mode == "rising":
    u = sorted(rng.randint(1, maxu) for _ in range(n))
    for _ in range(n // 50):
        i, j = rng.randrange(n), rng.randrange(n)
        u[i], u[j] = u[j], u[i]
elif mode == "few":
    vals = [rng.randint(1, maxu) for _ in range(3)]
    u = [rng.choice(vals) for _ in range(n)]
elif mode == "same":
    x = rng.randint(1, maxu)
    u = [x] * n
elif mode == "zigzag":
    u = [rng.randint(maxu - maxu // 10, maxu) if i % 2 else rng.randint(1, max(1, maxu // 10)) for i in range(n)]
elif mode == "distinct":
    u = list(range(1, n + 1))
    rng.shuffle(u)
elif mode == "levels":
    u = [rng.randint(1, min(maxu, 300)) for _ in range(n)]
elif mode == "spike":
    x = rng.randint(1, maxu - 1)
    u = [x] * n
    u[rng.randint(n // 3, 2 * n // 3)] = maxu
else:
    u = [rng.randint(1, maxu) for _ in range(n)]
print(n)
print(" ".join(map(str, u)))
