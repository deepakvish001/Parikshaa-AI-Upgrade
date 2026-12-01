# Args: seed n mode [k]. Prints one test: n, then the token numbers p[1..n] (a permutation of 1..n).
# Size note: the stated limit is n <= 2 * 10^5, but a permutation of 2 * 10^5 numbers takes about 1.3 MB,
# over the 900 KB input cap (the numbers cannot be made shorter: they must be 1..n). So the largest tests
# stop at n = 1.4 * 10^5, about 850 KB.
# mode (the queue):
#   rand     - a uniformly random permutation
#   sorted   - already in token order (answer 0)
#   rev      - token numbers n, n-1, ..., 1
#   rot      - shifted by k: position i holds token ((i - 1 + k) mod n) + 1 (one or a few long cycles);
#              k = 1 makes the "scan for the missing token" brute force walk to the end every time
#   pairs    - neighbours swapped: 2 1 4 3 ... (all cycles of length 2, answer n // 2)
#   onecycle - a random permutation that is one single cycle (answer n - 1)
#   fixmix   - only k percent of the positions are shuffled among themselves, the rest stay in place
#   cyclen   - random cycles, every one of length k (the last one shorter if k does not divide n)
#   twobig   - 2 random cycles of about n / 2 each (answer n - 2)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
k = int(args[3]) if len(args) > 3 else 1
rng = random.Random(seed)


def from_cycles(groups):
    p = [0] * n
    for g in groups:
        for t in range(len(g)):
            p[g[t]] = g[(t + 1) % len(g)] + 1
    return p


if mode == "rand":
    p = list(range(1, n + 1))
    rng.shuffle(p)
elif mode == "sorted":
    p = list(range(1, n + 1))
elif mode == "rev":
    p = list(range(n, 0, -1))
elif mode == "rot":
    p = [(i + k) % n + 1 for i in range(n)]
elif mode == "pairs":
    p = list(range(1, n + 1))
    for i in range(0, n - 1, 2):
        p[i], p[i + 1] = p[i + 1], p[i]
elif mode == "onecycle":
    order = list(range(n))
    rng.shuffle(order)
    p = from_cycles([order])
elif mode == "fixmix":
    p = list(range(1, n + 1))
    idx = [i for i in range(n) if rng.randrange(100) < k]
    vals = [p[i] for i in idx]
    rng.shuffle(vals)
    for i, v in zip(idx, vals):
        p[i] = v
elif mode == "cyclen":
    order = list(range(n))
    rng.shuffle(order)
    p = from_cycles([order[s:s + k] for s in range(0, n, k)])
elif mode == "twobig":
    order = list(range(n))
    rng.shuffle(order)
    h = n // 2
    p = from_cycles([order[:h], order[h:]] if h > 0 else [order])
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, p)) + "\n")
