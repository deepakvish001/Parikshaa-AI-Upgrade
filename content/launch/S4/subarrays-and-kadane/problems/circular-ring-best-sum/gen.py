# Args: seed n vmode. Prints one test: "n", then the n monthly profits v[1..n] of the shops on the ring.
# Size note: the stated limits are n <= 2 * 10^5 and |v[i]| <= 10^9, but 2 * 10^5 values of 10 digits
# would be far over the 900 KB input cap. So the tests with n near 2 * 10^5 use 1-digit profits, and the
# tests with profits near 10^9 on every shop stop at 7 * 10^4 shops (about 840 KB).
# vmode (the profits):
#   digit   - random in -9..9
#   big     - random in -10^9..10^9
#   pos     - random in 1..9: every shop gains, the best block is the whole ring
#   neg     - random in -9..-1: every shop loses, the best block is 1 shop
#   max     - every shop +10^9 (the largest answer)
#   min     - every shop -10^9 (the most negative answer)
#   zero    - every profit is 0
#   ends    - big gains in the first and the last tenth, losses in the middle: the best block wraps
#   endsbig - like ends, with values up to 10^9 (the wrapped total passes 2^31 - 1)
#   mostneg - random in -9..2: long losing runs with a few gains
#   middle  - losses in the first and last tenth, gains in the middle: the best block does not wrap
#   negzero - random in -9..0 with many zeros: the best is 0
#   cutmin  - long losses of -8..-1, and one run of gains with a single -9 (the smallest value) inside
#             it: cutting the ring at the smallest shop and running plain Kadane splits the best block
#   onebig  - random losses in -10^9..-1 and one gain of 10^9 in the middle: a best prefix plus a
#             best suffix that may overlap counts the gain twice
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
vmode = args[2] if len(args) > 2 else "digit"
rng = random.Random(seed)
V = 10**9

if vmode == "digit":
    v = [rng.randint(-9, 9) for _ in range(n)]
elif vmode == "big":
    v = [rng.randint(-V, V) for _ in range(n)]
elif vmode == "pos":
    v = [rng.randint(1, 9) for _ in range(n)]
elif vmode == "neg":
    v = [rng.randint(-9, -1) for _ in range(n)]
elif vmode == "max":
    v = [V] * n
elif vmode == "min":
    v = [-V] * n
elif vmode == "zero":
    v = [0] * n
elif vmode in ("ends", "endsbig"):
    hi = 9 if vmode == "ends" else V
    edge = max(1, n // 10)
    v = []
    for i in range(n):
        if i < edge or i >= n - edge:
            v.append(rng.randint(-hi // 3, hi))
        else:
            v.append(rng.randint(-hi, hi // 3))
elif vmode == "mostneg":
    v = [rng.randint(-9, 2) for _ in range(n)]
elif vmode == "middle":
    edge = max(1, n // 10)
    v = [rng.randint(-9, 3) if (i < edge or i >= n - edge) else rng.randint(-3, 9) for i in range(n)]
elif vmode == "negzero":
    v = [rng.choice([0, 0, rng.randint(-9, -1)]) for _ in range(n)]
elif vmode == "cutmin":
    v = [rng.randint(-8, -1) for _ in range(n)]
    lo, hi = n // 4, n // 2
    for i in range(lo, hi):
        v[i] = rng.randint(1, 9)
    v[(lo + hi) // 2] = -9
elif vmode == "onebig":
    v = [rng.randint(-V, -1) for _ in range(n)]
    v[n // 2] = V
else:
    raise SystemExit("unknown vmode " + vmode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, v)) + "\n")
