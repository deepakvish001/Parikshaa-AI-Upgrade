# Args: seed n k lo hi [mode]. Prints one test.
# Modes: random (default), exact (many values appear exactly k times, the rest k - 1 or k + 1 times),
#        none (no value appears exactly k times), more (half the values exactly k, half more than k),
#        same (one value n times).
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, lo, hi = map(int, args[:5])
mode = args[5] if len(args) > 5 else "random"
rng = random.Random(seed)
k = max(1, min(k, n))


def build(choices):
    vals = rng.sample(range(lo, hi + 1), min(hi - lo + 1, n))
    groups = []
    left = n
    i = 0
    while left > 0:
        c = min(rng.choice(choices), left)
        if mode == "none" and c == k:
            if groups:
                groups[-1][1] += c
                left -= c
                continue
            if k >= 2:
                c = 1
        groups.append([vals[i], c])
        i += 1
        left -= c
    a = []
    for v, c in groups:
        a += [v] * c
    rng.shuffle(a)
    return a


if mode == "same":
    a = [rng.randint(lo, hi)] * n
elif mode == "exact":
    a = build([k, k, k - 1 if k > 1 else k, k + 1])
elif mode == "none":
    a = build([c for c in range(1, k + 4) if c != k])
elif mode == "more":
    a = build([k, k + 1, k + 2, 2 * k + 1])
else:
    a = [rng.randint(lo, hi) for _ in range(n)]
print(len(a), k)
print(" ".join(map(str, a)))
