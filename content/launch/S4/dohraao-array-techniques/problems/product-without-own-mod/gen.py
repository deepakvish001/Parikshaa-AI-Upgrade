# Args: seed n mode. Prints one test: n, then the n counts a[1..n].
# mode:
#   big      - every count random in 1..10^9 (no zero; products pass 2^31 and 2^63 before the mod)
#   rand     - random in 0..10^9, with a zero now and then (about 1 in 1000)
#   small    - random in 0..9 (many zeros)
#   onezero  - like big, but exactly 1 count is 0, at a random place
#   zerofirst / zerolast - like big, with the 1 zero at the first / last village
#   twozero  - like big, with exactly 2 zeros (every answer is 0)
#   ones     - every count 1 (every answer 1)
#   max      - every count 10^9
#   pow2     - every count 2 (products wrap the mod many times: 2^(n-1) mod p)
#   near     - counts in 10^9 - 100..10^9
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "big"
rng = random.Random(seed)
V = 10**9


def big():
    return [rng.randint(1, V) for _ in range(n)]


if mode == "big":
    a = big()
elif mode == "rand":
    a = [0 if rng.random() < 0.001 else rng.randint(1, V) for _ in range(n)]
elif mode == "small":
    a = [rng.randint(0, 9) for _ in range(n)]
elif mode == "onezero":
    a = big()
    a[rng.randrange(n)] = 0
elif mode == "zerofirst":
    a = big()
    a[0] = 0
elif mode == "zerolast":
    a = big()
    a[n - 1] = 0
elif mode == "twozero":
    a = big()
    p = rng.sample(range(n), 2)
    a[p[0]] = 0
    a[p[1]] = 0
elif mode == "ones":
    a = [1] * n
elif mode == "max":
    a = [V] * n
elif mode == "pow2":
    a = [2] * n
elif mode == "near":
    a = [rng.randint(V - 100, V) for _ in range(n)]
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, a)) + "\n")
