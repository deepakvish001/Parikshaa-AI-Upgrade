# Args: seed n k m mode. Prints one test: "n k", then a string of n lowercase letters.
# The letters come from the first m letters of the alphabet (1 <= m <= 26).
# Size: n = 2 * 10^5 letters is about 200 KB, under the 900 KB cap.
# Modes:
#   random - every letter uniform among the m letters
#   runs   - runs of one letter with random lengths 1..40, letters among the m
#   one    - every letter is 'a' (1 distinct letter)
#   drift  - the letter changes slowly: a random walk over the m letters, so windows of k
#            letters are long and keep moving
#   cycle  - the m letters repeated in order: abc..abc.. (any window of length >= m has all m)
import random
import sys

args = sys.stdin.readline().split()
seed, n, k, m = int(args[0]), int(args[1]), int(args[2]), int(args[3])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)
letters = "abcdefghijklmnopqrstuvwxyz"[:m]

if mode == "one":
    s = "a" * n
elif mode == "runs":
    out = []
    while len(out) < n:
        out.extend(rng.choice(letters) * rng.randint(1, 40))
    s = "".join(out[:n])
elif mode == "drift":
    out, cur = [], rng.randrange(m)
    for _ in range(n):
        if rng.random() < 0.02:
            cur = min(m - 1, max(0, cur + rng.choice((-1, 1))))
        out.append(letters[cur] if rng.random() < 0.9 else letters[min(m - 1, cur + 1)])
    s = "".join(out)
elif mode == "cycle":
    s = "".join(letters[i % m] for i in range(n))
else:
    s = "".join(rng.choice(letters) for _ in range(n))
print(n, k)
print(s)
