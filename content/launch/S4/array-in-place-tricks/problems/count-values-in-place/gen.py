# Args: seed n mode [x]. Prints one test: n, then the n ward numbers w[1..n], each in 1..n.
# The largest test (n = 10^5) is about 590 KB of input; the output is n small counts.
# mode (the log):
#   rand  - every trip goes to a random ward
#   perm  - every ward gets exactly 1 trip, in random order
#   same  - every trip goes to 1 ward: x = 1 (the first ward), n (the last ward), mid, or rand
#   few   - the trips go to x random wards only (x >= 8 at n = 10^5, so no count passes about 1.3 * 10^4)
#   skew  - half the trips go to ward 1, the rest are random (ward 1 gets about n / 2 trips)
#   top   - every trip goes to a ward in the top half; many trips go to ward n
# With n = 10^5, "same 1" and "skew" push the cell of ward 1 to about 10^10, which breaks a 32-bit int.
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
x = args[3] if len(args) > 3 else "rand"
rng = random.Random(seed)

if mode == "rand":
    w = [rng.randint(1, n) for _ in range(n)]
elif mode == "perm":
    w = list(range(1, n + 1))
    rng.shuffle(w)
elif mode == "same":
    v = {"1": 1, "n": n, "mid": (n + 1) // 2}.get(x)
    if v is None:
        v = rng.randint(1, n)
    w = [v] * n
elif mode == "few":
    k = min(n, int(x))
    wards = rng.sample(range(1, n + 1), k)
    w = [rng.choice(wards) for _ in range(n)]
elif mode == "skew":
    w = [1 if rng.random() < 0.5 else rng.randint(1, n) for _ in range(n)]
elif mode == "top":
    lo = n // 2 + 1
    w = [n if rng.random() < 0.3 else rng.randint(lo, n) for _ in range(n)]
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, w)) + "\n")
