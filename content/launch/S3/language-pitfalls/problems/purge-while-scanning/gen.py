# Args: seed n t mode. Prints one test: "n t", then n photo scores.
# Modes:
#   small  - scores from 1 to 6, t from 1 to 5 (many repeats and many low photos; the brute checks these)
#   random - scores from 1 to 10^6, t near the middle
#   runs   - long runs of the same score, all at least t (only repeats are removed)
#   low    - every score is below t (all photos go: the anti test for erasing from the front)
#   keep   - every score is at least t and no 2 neighbours are equal (nothing is removed)
#   mixed  - scores from 1 to 999, t = 500 (half the photos go, the large tests stay under 1 MiB)
#   echo   - a low photo between 2 equal good photos again and again: x low x low x ...
import random
import sys

args = sys.stdin.readline().split()
seed, n, t = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)
a = []
if mode == "small":
    a = [rng.randint(1, 6) for _ in range(n)]
elif mode == "random":
    a = [rng.randint(1, 10**6) for _ in range(n)]
elif mode == "runs":
    while len(a) < n:
        a += [rng.randint(t, t + 50)] * rng.randint(1, 6)
    a = a[:n]
elif mode == "low":
    a = [rng.randint(1, t - 1) for _ in range(n)]
elif mode == "keep":
    for i in range(n):
        x = rng.randint(t, t + 900)
        while a and x == a[-1]:
            x = rng.randint(t, t + 900)
        a.append(x)
elif mode == "mixed":
    a = [rng.randint(1, 999) for _ in range(n)]
elif mode == "echo":
    good = rng.randint(t, t + 99)
    for i in range(n):
        if i % 2 == 0:
            a.append(good if rng.random() < 0.8 else rng.randint(t, t + 99))
        else:
            a.append(rng.randint(1, t - 1))
print(n, t)
print(" ".join(map(str, a)))
