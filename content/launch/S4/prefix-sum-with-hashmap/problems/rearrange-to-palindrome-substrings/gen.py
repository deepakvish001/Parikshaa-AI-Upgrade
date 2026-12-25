# Args: seed n mode A. Prints one test: "n", then the string s of n lowercase letters.
# A is the number of letters used (the first A letters, 1..26).
# mode (the string):
#   rand   - every block a random letter among the first A letters
#   same   - every block 'a': every stretch is mirror-ready, the answer is n (n + 1) / 2
#   cycle  - a b c ... (A letters) repeated: few mirror-ready stretches besides single blocks
#   runs   - runs of 1 letter, each 1..8 blocks long, letters random among A
#   mirror - random palindromes of length 1..12 over A letters, written one after another
#   twin   - a random word w over A letters followed by w reversed, repeated: many stretches with
#            every letter even, which a 'same mask only' count gets right but the rest it misses
#   tail   - random among the LAST A letters (up to z): a mask that is too narrow for bit 25, or
#            a loop over fewer than 26 flips, gets these wrong
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
A = int(args[3]) if len(args) > 3 else 26
rng = random.Random(seed)
pool = "abcdefghijklmnopqrstuvwxyz"[:A]

if mode == "rand":
    s = [rng.choice(pool) for _ in range(n)]
elif mode == "tail":
    s = [rng.choice("abcdefghijklmnopqrstuvwxyz"[-A:]) for _ in range(n)]
elif mode == "same":
    s = ["a"] * n
elif mode == "cycle":
    s = [pool[i % A] for i in range(n)]
elif mode == "runs":
    s = []
    while len(s) < n:
        s.extend(rng.choice(pool) * rng.randint(1, 8))
elif mode == "mirror":
    s = []
    while len(s) < n:
        m = rng.randint(1, 12)
        half = [rng.choice(pool) for _ in range((m + 1) // 2)]
        s.extend(half + half[: m // 2][::-1])
elif mode == "twin":
    s = []
    while len(s) < n:
        w = [rng.choice(pool) for _ in range(rng.randint(1, 6))]
        s.extend(w + w[::-1])
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + "".join(s[:n]) + "\n")
