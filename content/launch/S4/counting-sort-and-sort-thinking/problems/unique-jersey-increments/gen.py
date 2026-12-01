# Args: seed n mode V. Prints one test: n, then the n requested room numbers.
# Size note: the stated limits are n <= 2 * 10^5 and room numbers <= 10^9, but 2 * 10^5 numbers of
# 11 bytes would be far over the 900 KB input cap. So the tests with n = 2 * 10^5 use short numbers
# (V <= 999), and the tests with room numbers near 10^9 stop at 7.5 * 10^4 students.
# mode (all numbers in 1..V):
#   rand     - uniform in 1..V
#   same     - every number is V (the most pushes: 0 + 1 + ... + (n - 1))
#   dup      - only a few different numbers, many repeats
#   stairs   - each number in a short run appears twice: 1 1 2 2 3 3 ... (long cascades)
#   distinct - n different numbers (the answer is 0), shuffled
#   top      - uniform in V - 50 .. V (V = 10^9 pushes rooms past 10^9)
#   gaps     - clusters of repeats with free rooms between them, so some cascades stop early
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
V = int(args[3]) if len(args) > 3 else 10**9
rng = random.Random(seed)

if mode == "rand":
    a = [rng.randint(1, V) for _ in range(n)]
elif mode == "same":
    a = [V] * n
elif mode == "dup":
    pool = [rng.randint(1, V) for _ in range(max(1, min(5, V)))]
    a = [rng.choice(pool) for _ in range(n)]
elif mode == "stairs":
    start = rng.randint(1, max(1, V - n // 2))
    a = [min(V, start + i // 2) for i in range(n)]
    rng.shuffle(a)
elif mode == "distinct":
    a = rng.sample(range(1, V + 1), n)
elif mode == "top":
    a = [rng.randint(max(1, V - 50), V) for _ in range(n)]
elif mode == "gaps":
    a = []
    while len(a) < n:
        c = rng.randint(1, V)
        a += [c] * rng.randint(1, 4)
    a = a[:n]
    rng.shuffle(a)
else:
    raise SystemExit("unknown mode " + mode)
sys.stdout.write(f"{n}\n" + " ".join(map(str, a)) + "\n")
