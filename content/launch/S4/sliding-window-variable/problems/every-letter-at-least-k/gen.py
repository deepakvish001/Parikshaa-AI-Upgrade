# Args: seed n k mode A. Prints one test: "n k", then the bead string s of n lowercase letters.
# A is the number of colours used (the first A letters, 1..26); some modes add rare colours.
# mode (the string):
#   rand   - every bead a random colour among the first A letters
#   runs   - runs of 1 colour, each run 1..2k beads long, colours random among A
#   lonely - random colours among the first A letters (A <= 20), plus R rare beads at random
#            places, coloured u..z so that each rare colour appears at most k - 1 times in the
#            whole string: the rare beads can never be in a good piece, they cut the string into
#            parts, and the answer lies inside 1 part. R = min(6 (k - 1), n // (3k) + 1).
#   same   - every bead is 'a'
#   cycle  - a b c ... (A letters) repeated: every colour spread evenly
#   patch  - patches of 1..3k beads, each patch using its own random 1..4 colours among A: a
#            colour can be common in 1 patch and rare in the next, so good pieces start and end
#            inside the string and the answer is usually far from both 0 and n
#   skew   - 'a' on about 70% of the beads, the rest random among the A colours: the most
#            frequent colour is far above k while others are not
import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
A = int(args[4]) if len(args) > 4 else 26
rng = random.Random(seed)
L = "abcdefghijklmnopqrstuvwxyz"
pool = L[:A]

if mode == "rand":
    s = [rng.choice(pool) for _ in range(n)]
elif mode == "runs":
    s = []
    while len(s) < n:
        s.extend(rng.choice(pool) * rng.randint(1, 2 * k))
    s = s[:n]
elif mode == "lonely":
    if A > 20:
        raise SystemExit("lonely needs A <= 20")
    s = [rng.choice(pool) for _ in range(n)]
    R = min(6 * (k - 1), n // (3 * k) + 1)
    for idx, pos in enumerate(rng.sample(range(n), min(R, n))):
        s[pos] = "uvwxyz"[idx % 6]
elif mode == "same":
    s = ["a"] * n
elif mode == "cycle":
    s = [pool[i % A] for i in range(n)]
elif mode == "patch":
    s = []
    while len(s) < n:
        cols = rng.sample(pool, rng.randint(1, min(A, 4)))
        s.extend(rng.choice(cols) for _ in range(rng.randint(1, 3 * k)))
    s = s[:n]
elif mode == "skew":
    s = ["a" if rng.random() < 0.7 else rng.choice(pool) for _ in range(n)]
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n} {k}\n" + "".join(s) + "\n")
