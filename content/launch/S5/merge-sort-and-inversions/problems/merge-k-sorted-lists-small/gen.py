# Args: seed k N vmax [mode]. Prints one test: k sorted lists with N numbers in total, values in 1..vmax.
# mode: random (default: random sizes, some lists may be empty), equal (sizes differ by at most 1),
#       skew (one list holds about half the numbers, the rest are small), empties (about half the lists
#       are empty), ones (every list has exactly one number; needs N = k), dup (only 5 different values),
#       chain (list 1 holds the smallest numbers, list 2 the next ones, and so on),
#       lastbig (the last list holds half of the numbers: with an odd k it waits round after round).
import random
import sys

args = sys.stdin.readline().split()
seed, k, N, vmax = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if mode == "ones":
    assert N == k
    sizes = [1] * k
elif mode == "equal":
    sizes = [N // k + (1 if t < N % k else 0) for t in range(k)]
elif mode == "lastbig":
    rest = N - N // 2
    cuts = sorted(rng.randint(0, rest) for _ in range(k - 2))
    sizes = [b - a for a, b in zip([0] + cuts, cuts + [rest])] + [N // 2]
else:
    if mode == "skew":
        big = N // 2
        rest = N - big
    else:
        big, rest = 0, N
    cuts = sorted(rng.randint(0, rest) for _ in range(k - 1))
    sizes = [b - a for a, b in zip([0] + cuts, cuts + [rest])]
    if mode == "empties":
        # move the numbers of about half the lists into their neighbours
        for t in range(0, k - 1, 2):
            if rng.random() < 0.9:
                sizes[t + 1] += sizes[t]
                sizes[t] = 0
    if mode == "skew":
        sizes[rng.randrange(k)] += big
assert sum(sizes) == N and len(sizes) == k

if mode == "dup":
    pool = sorted(rng.sample(range(1, vmax + 1), min(5, vmax)))
    values = [rng.choice(pool) for _ in range(N)]
else:
    values = [rng.randint(1, vmax) for _ in range(N)]

lines = [str(k)]
if mode == "chain":
    values.sort()
    pos = 0
    for s in sizes:
        lines.append(" ".join(map(str, [s] + values[pos:pos + s])))
        pos += s
else:
    pos = 0
    for s in sizes:
        part = sorted(values[pos:pos + s])
        lines.append(" ".join(map(str, [s] + part)))
        pos += s
print("\n".join(lines))
