# Args: seed t n wet [mode]. Prints one test file with t tests of n days; wet is the chance (in %) that a day has rain.
# Modes: random (default), vary (each test has a random size from 1 to n), dry (no rain at all),
#        endrun (the longest streak runs to the last day), tie (the longest length appears twice, the later one
#        also late in the list), bigrain (rainy days have large values up to 500).
import random
import sys

args = sys.stdin.readline().split()
seed, t, n, wet = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)


def rainy():
    return rng.randint(400, 500) if mode == "bigrain" else rng.randint(1, 60)


def longest(days):
    best = cur = 0
    for d in days:
        cur = cur + 1 if d > 0 else 0
        best = max(best, cur)
    return best


lines = [str(t)]
for _ in range(t):
    size = rng.randint(1, n) if mode == "vary" else n
    if mode == "dry":
        days = [0] * size
    else:
        days = [rainy() if rng.randint(1, 100) <= wet else 0 for _ in range(size)]
    if mode == "endrun" and size >= 3:
        body = days[:size - 1]
        run = min(longest(body) + 1, size - 1)
        days = body[:size - 1 - run] + [0] + [rainy() for _ in range(run)]
        days = days[:size]
    if mode == "tie" and size >= 5:
        k = max(1, min(longest(days), (size - 1) // 2))
        days = [d if rng.random() < 0.5 else 0 for d in days]
        cap = []  # keep every middle streak shorter than k
        cur = 0
        for d in days:
            cur = cur + 1 if d > 0 else 0
            cap.append(d if cur < k else 0)
            if cur >= k:
                cur = 0
        days = cap
        days[0:k] = [rainy() for _ in range(k)]
        days[k] = 0
        days[size - k:] = [rainy() for _ in range(k)]
        days[size - k - 1] = 0
    lines.append(str(len(days)))
    lines.append(" ".join(map(str, days)))
print("\n".join(lines))
