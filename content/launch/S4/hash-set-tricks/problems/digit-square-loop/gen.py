# Args: seed w q mode [pool]. Prints one test: "w q", then q starting numbers, 1 per line.
# The machine: next = (x * x) // 10^(w / 2) % 10^w, the middle w digits of the square written with 2w digits.
# mode:
#   rand    - starts uniform in 0..10^w - 1
#   long    - draws `pool` random starts (default 3000) and keeps the q with the most steps before a
#             repeat: with w = 8 about 14000 to 16800 steps each (the slow idea's worst case)
#   cycle   - starts that are already on their loop (the answer has steps = loop length)
#   tails   - starts 1 step before a loop, or a few steps before it
#   small   - starts 0..q - 1 (0 maps to 0; small numbers fall to 0 fast)
#   chain   - 1 long start and q - 1 numbers from its own path (catches a memory shared between
#             starts that reuses a step count of another start)
#   round   - starts with many zeros at the end (like 2100 or 37000000), which often end in short loops
import random
import sys

args = sys.stdin.readline().split()
seed, w, q = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
pool = int(args[4]) if len(args) > 4 else 3000
rng = random.Random(seed)
M = 10**w
D = 10**(w // 2)
memo = {}   # number -> (steps before its loop, loop length)


def nxt(x):
    return x * x // D % M


def info(x):
    path, pos = [], {}
    while x not in memo and x not in pos:
        pos[x] = len(path)
        path.append(x)
        x = nxt(x)
    if x in pos:
        c = len(path) - pos[x]
        for node in path[pos[x]:]:
            memo[node] = (0, c)
        path = path[:pos[x]]
    t, c = memo[x]
    for node in reversed(path):
        t += 1
        memo[node] = (t, c)
    return memo[path[0]] if path else memo[x]


if mode == "rand":
    starts = [rng.randrange(M) for _ in range(q)]
elif mode == "long":
    cand = []
    for _ in range(pool):
        x = rng.randrange(M)
        t, c = info(x)
        cand.append((t + c, x))
    cand.sort(reverse=True)
    starts = [x for _, x in cand[:q]]
    rng.shuffle(starts)
elif mode in ("cycle", "tails"):
    starts = []
    tries = 0
    while len(starts) < q and tries < 200000:
        tries += 1
        x = rng.randrange(M)
        info(x)
        y = x
        while memo[y][0] > 0:
            y = nxt(y)
        if mode == "cycle":
            starts.append(y if rng.random() < 0.7 else nxt(y))
        else:
            back = rng.choice([1, 1, 2, 3])
            if memo[x][0] >= back:
                z = x
                while memo[z][0] > back:
                    z = nxt(z)
                starts.append(z)
elif mode == "chain":
    x = max((rng.randrange(M) for _ in range(pool)), key=lambda v: sum(info(v)))
    path = [x]
    for _ in range(sum(info(x)) - 1):
        path.append(nxt(path[-1]))
    starts = [x] + [rng.choice(path) for _ in range(q - 1)]
elif mode == "small":
    starts = list(range(min(q, M)))
    q = len(starts)
elif mode == "round":
    starts = []
    for _ in range(q):
        z = rng.randint(1, w - 1)
        starts.append(rng.randrange(1, 10**(w - z)) * 10**z % M)
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{w} {len(starts)}\n" + "".join(f"{x}\n" for x in starts))
