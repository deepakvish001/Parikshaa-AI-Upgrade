# Args: seed n mode. Prints one test: n, then a string of n characters, '1' for a chair with a cousin, '0' for an
# empty chair. The chairs stand in a ring: chair n is next to chair 1.
# mode:
#   rand    - each chair holds a cousin with probability 1/2
#   sparse  - probability 1/10
#   dense   - probability 9/10
#   half    - exactly n // 2 cousins on random chairs (the block is about half the table: the slow recount
#             does about n * n / 2 steps)
#   wrap    - the best block crosses from chair n to chair 1: a run of cousins at the end, a run at the start,
#             a few holes, and noise in the middle (catches looking only at straight blocks)
#   split   - the cousins are split between the last chairs and the first chairs, nothing in between
#   blocks  - several runs of cousins with gaps between them
#   alt     - 1010...: cousins on every second chair
#   zero    - no cousins at all
#   all     - a cousin on every chair
#   one     - exactly 1 cousin
#   gappy   - few cousins, far apart, with long empty gaps between the first and the last
#   decoy   - one long solid run of cousins, and elsewhere a longer stretch with a few holes that holds more
#             cousins (catches gathering everyone around the longest run)
#   seam    - a solid block of cousins that starts exactly on chair n and goes on from chair 1: only that 1
#             block gives 0 (catches a wrap loop that stops 1 start early)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
rng = random.Random(seed)

if mode == "rand":
    a = [rng.randint(0, 1) for _ in range(n)]
elif mode == "sparse":
    a = [1 if rng.random() < 0.1 else 0 for _ in range(n)]
elif mode == "dense":
    a = [1 if rng.random() < 0.9 else 0 for _ in range(n)]
elif mode == "half":
    a = [0] * n
    for i in rng.sample(range(n), n // 2):
        a[i] = 1
elif mode == "wrap":
    a = [1 if rng.random() < 0.3 else 0 for _ in range(n)]
    tail = max(1, n // 4)
    head = max(1, n // 4)
    for i in range(head):
        a[i] = 1 if rng.random() < 0.9 else 0
    for i in range(n - tail, n):
        a[i] = 1 if rng.random() < 0.9 else 0
elif mode == "split":
    a = [0] * n
    t = max(1, n // 5)
    for i in range(t):
        a[i] = 1
        a[n - 1 - i] = 1
    for _ in range(max(1, n // 50)):
        a[rng.randrange(n)] = 0
elif mode == "blocks":
    a = [0] * n
    i = 0
    while i < n:
        run = rng.randint(1, max(1, n // 8))
        gap = rng.randint(1, max(1, n // 8))
        for j in range(i, min(n, i + run)):
            a[j] = 1
        i += run + gap
elif mode == "alt":
    a = [1 if i % 2 == 0 else 0 for i in range(n)]
elif mode == "zero":
    a = [0] * n
elif mode == "all":
    a = [1] * n
elif mode == "one":
    a = [0] * n
    a[rng.randrange(n)] = 1
elif mode == "gappy":
    a = [0] * n
    for i in rng.sample(range(n), max(1, min(n, rng.randint(2, 6)))):
        a[i] = 1
elif mode == "decoy":
    a = [0] * n
    run = max(2, n // 10)
    for i in range(run):
        a[i] = 1
    st = n // 2
    for i in range(st, min(n, st + 3 * run)):
        a[i] = 0 if (i - st) % 10 == 9 else 1
elif mode == "seam":
    a = [0] * n
    g = max(2, n // 3)
    for i in range(g):
        a[(n - 1 + i) % n] = 1
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n{''.join(map(str, a))}\n")
