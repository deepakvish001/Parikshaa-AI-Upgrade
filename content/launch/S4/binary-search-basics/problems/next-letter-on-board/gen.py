# Args: seed n q k mode. Prints one test: "n q", then the n rack labels as one sorted string,
# then the q query letters as one string. The labels use k different letters (1 <= k <= 26),
# picked at random from a..z, so k small means many repeats.
# Modes (which query letters are asked):
#   random - any letter a..z
#   board  - only letters that are on the racks (tests "strictly after")
#   high   - only letters from the last label to z (every answer wraps round)
#   low    - only letters before the first label (every answer is the first label)
import random
import sys

args = sys.stdin.readline().split()
seed, n, q, k = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
abc = "abcdefghijklmnopqrstuvwxyz"
k = max(1, min(k, 26, n))
letters = sorted(rng.sample(abc, k))
# every chosen letter appears at least once
s = letters + [rng.choice(letters) for _ in range(n - k)]
s.sort()
if mode == "board":
    pool = letters
elif mode == "high":
    pool = [c for c in abc if c >= s[-1]]
elif mode == "low":
    pool = [c for c in abc if c < s[0]] or [s[0]]
else:
    pool = list(abc)
t = [rng.choice(pool) for _ in range(q)]
print(n, q)
print("".join(s))
print("".join(t))
