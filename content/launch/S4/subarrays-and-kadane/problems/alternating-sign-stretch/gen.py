# Args: seed n mode V. Prints one test: "n", then the n card numbers a[1..n].
# Size note: the stated limits are n <= 2 * 10^5 and |a[i]| <= 10^9, but 2 * 10^5 values of 10
# characters would be far over the 900 KB input cap. So the tests with n near 2 * 10^5 use
# V <= 99 (2-digit numbers), and the tests with numbers near 10^9 stop at about 7 * 10^4 cards.
# mode (the card numbers):
#   rand   - random in -V..V
#   pos    - random in 1..V
#   neg    - random in -V..-1
#   incneg - n different numbers in -V..-1, sorted from small to large: every block has a negative
#            score (catches starting the best at 0); needs V >= n
#   alt    - +V, -V, +V, -V, ...: the block of all cards scores n * V (the largest answer)
#   altodd - -V, +V, -V, +V, ...: the best block starts at card 2, an odd index (catches trying
#            only even starts)
#   lone   - 1 card of 10^9 at a random place, rising numbers in 1..V before it and falling numbers
#            after it: the best block is that 1 card alone (catches forgetting blocks of 1 card);
#            needs V >= n
#   flat   - every card is V: every block of even length scores 0, of odd length V
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
mode = args[2] if len(args) > 2 else "rand"
V = int(args[3]) if len(args) > 3 else 99
rng = random.Random(seed)

if mode == "rand":
    a = [rng.randint(-V, V) for _ in range(n)]
elif mode == "pos":
    a = [rng.randint(1, V) for _ in range(n)]
elif mode == "neg":
    a = [rng.randint(-V, -1) for _ in range(n)]
elif mode == "incneg":
    a = sorted(rng.sample(range(-V, 0), n))
elif mode == "alt":
    a = [V if i % 2 == 0 else -V for i in range(n)]
elif mode == "altodd":
    a = [-V if i % 2 == 0 else V for i in range(n)]
elif mode == "lone":
    p = rng.randint(0, n - 1)
    a = sorted(rng.sample(range(1, V + 1), p)) + [10**9] + sorted(rng.sample(range(1, V + 1), n - 1 - p), reverse=True)
elif mode == "flat":
    a = [V] * n
else:
    raise SystemExit("unknown mode " + mode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, a)) + "\n")
