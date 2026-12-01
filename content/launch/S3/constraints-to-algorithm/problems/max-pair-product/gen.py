# Args: seed n mode. Prints one test.
# Modes:
#   small  - values in -20..20 (the brute can check it)
#   tiny   - values in -999..999 (short numbers, so n can be 2 * 10^5)
#   random - values anywhere in -10^9..10^9 (n up to about 8 * 10^4 keeps the input under 1 MiB)
#   pos    - values in 1..10^9
#   negbig - values in 0..10^8 plus two values near -10^9: the two smallest win
#   big    - every |value| in 9 * 10^8..10^9 with random signs (products near 10^18, past int)
import random
import sys

LIMIT = 10 ** 9
args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "random"
rng = random.Random(seed)

if mode == "small":
    a = [rng.randint(-20, 20) for _ in range(n)]
elif mode == "tiny":
    a = [rng.randint(-999, 999) for _ in range(n)]
elif mode == "pos":
    a = [rng.randint(1, LIMIT) for _ in range(n)]
elif mode == "negbig":
    a = [rng.randint(0, 10 ** 8) for _ in range(n - 2)]
    a += [-rng.randint(LIMIT - 1000, LIMIT), -rng.randint(LIMIT - 1000, LIMIT)]
    rng.shuffle(a)
elif mode == "big":
    a = [rng.choice([-1, 1]) * rng.randint(9 * 10 ** 8, LIMIT) for _ in range(n)]
else:
    a = [rng.randint(-LIMIT, LIMIT) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
