# Args: seed n vmode. Prints one test: "n", then the n readings a[1..n].
# Size note: the stated limits are n <= 2 * 10^5 and |a[i]| <= 10^9, but 2 * 10^5 values of 11 bytes
# are far over the 900 KB input cap. So the tests with n near 2 * 10^5 use short values (vmode digit,
# neg, alt, altneg, bias, odd, even), and the tests with values near 10^9 stop at about 7 * 10^4 readings.
# vmode (the readings):
#   digit  - random in -9..9
#   neg    - random in -9..-1 (half of them negative odd numbers: catches a % 2 == 1)
#   big    - random in -10^9..10^9
#   alt    - odd, even, odd, even, ... with random digits 0..9 (the largest answer, about n^2 / 4)
#   altneg - like alt but every reading is negative or 0
#   bias   - 60% odd, 40% even digits, so the balance drifts away from 0
#   odd    - only odd digits, some negative: the answer is 0
#   even   - only even digits, some negative: the answer is 0
#   blocks - runs of odd readings then runs of even readings, lengths 1..20
#   wave   - runs of negative odd then even readings, lengths 1..3000: the balance goes far above and
#            below 0 (catches a key of |balance| and a too small array offset)
import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
vmode = args[2] if len(args) > 2 else "digit"
rng = random.Random(seed)
B = 10**9
ODD = [-9, -7, -5, -3, -1, 1, 3, 5, 7, 9]
EVEN = [-8, -6, -4, -2, 0, 2, 4, 6, 8]

if vmode == "digit":
    a = [rng.randint(-9, 9) for _ in range(n)]
elif vmode == "neg":
    a = [rng.randint(-9, -1) for _ in range(n)]
elif vmode == "big":
    a = [rng.randint(-B, B) for _ in range(n)]
elif vmode == "alt":
    a = [rng.choice((1, 3, 5, 7, 9)) if i % 2 == 0 else rng.choice((0, 2, 4, 6, 8)) for i in range(n)]
elif vmode == "altneg":
    a = [rng.choice((-1, -3, -5, -7, -9)) if i % 2 == 0 else rng.choice((0, -2, -4, -6, -8)) for i in range(n)]
elif vmode == "bias":
    a = [rng.choice(ODD) if rng.random() < 0.6 else rng.choice(EVEN) for _ in range(n)]
elif vmode == "odd":
    a = [rng.choice(ODD) for _ in range(n)]
elif vmode == "even":
    a = [rng.choice(EVEN) for _ in range(n)]
elif vmode == "blocks":
    a = []
    odd = True
    while len(a) < n:
        a += [rng.choice(ODD) if odd else rng.choice(EVEN) for _ in range(rng.randint(1, 20))]
        odd = not odd
    a = a[:n]
elif vmode == "wave":
    a = []
    odd = True
    while len(a) < n:
        a += [rng.choice((-1, -3, -5, -7, -9)) if odd else rng.choice(EVEN) for _ in range(rng.randint(1, 3000))]
        odd = not odd
    a = a[:n]
else:
    raise SystemExit("unknown vmode " + vmode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, a)) + "\n")
