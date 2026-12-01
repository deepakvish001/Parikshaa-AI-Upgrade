# Args: seed n mode A [L]. Prints one test: "n", then the string s of n lowercase letters.
# A is the number of letters used (the first A letters, 1..26).
# mode (the string):
#   rand   - every box a random letter among the first A letters
#   pairs  - n // 2 random letters, each written twice, then shuffled: the whole string is
#            all-even when n is even; when n is odd, 1 extra random letter is put at a random place
#   plant  - random letters among all 26 (few even stretches), with an all-even block of length L
#            (L even, letters among the first A, made like pairs) planted at a random place: the
#            answer is about L and starts and ends inside the string
#   same   - every box 'a'
#   cycle  - a b c ... (A letters) repeated: an all-even stretch must be a multiple of 2A long
#   ladder - a, ab, abc, ... : letter i (0-based) first appears late; many masks repeat only far
#            apart, so the first index and the last index of a mask give very different lengths
#   tail   - n odd: an all-even block of length n - 1 (pairs over A <= 25 letters), then 1 'z' that
#            appears nowhere else: the answer n - 1 is a prefix starting at box 1 (needs the empty prefix)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
A = int(args[3]) if len(args) > 3 else 26
L = int(args[4]) if len(args) > 4 else 0
rng = random.Random(seed)
ALPHA = "abcdefghijklmnopqrstuvwxyz"
pool = ALPHA[:A]


def pairs_block(m, letters):
    half = [rng.choice(letters) for _ in range(m // 2)]
    b = half + half
    rng.shuffle(b)
    if m % 2 == 1:
        b.insert(rng.randint(0, len(b)), rng.choice(letters))
    return b


if mode == "rand":
    s = [rng.choice(pool) for _ in range(n)]
elif mode == "pairs":
    s = pairs_block(n, pool)
elif mode == "plant":
    L = min(L - L % 2, n)
    block = pairs_block(L, pool)
    pos = rng.randint(0, n - L)
    s = [rng.choice(ALPHA) for _ in range(pos)] + block + [rng.choice(ALPHA) for _ in range(n - L - pos)]
elif mode == "same":
    s = ["a"] * n
elif mode == "cycle":
    s = [pool[i % A] for i in range(n)]
elif mode == "ladder":
    s = []
    j = 1
    while len(s) < n:
        s.extend(pool[i % A] for i in range(j))
        j += 1
    s = s[:n]
elif mode == "tail":
    if A > 25 or n % 2 == 0:
        raise SystemExit("tail needs A <= 25 and n odd")
    s = pairs_block(n - 1, pool) + ["z"]
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + "".join(s) + "\n")
