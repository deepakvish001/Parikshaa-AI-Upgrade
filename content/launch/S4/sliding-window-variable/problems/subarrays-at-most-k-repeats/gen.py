# Args: seed n k cmode. Prints one test: "n k", then the n bangle colours c[1..n].
# k is clamped to 1..n.
# Size note: the stated limits are n <= 2 * 10^5 and c[i] <= 10^9, but 2 * 10^5 colours of 10 digits
# would be about 2.2 MB, far over the 900 KB input cap. So the tests with n near 2 * 10^5 use short
# colour ids (cmode few/mid/one/blocks), and the tests with ids near 10^9 stop at about 8 * 10^4 bangles.
# cmode (the colours):
#   few    - random in 1..3
#   mid    - random in 1..50
#   one    - every bangle has colour 7
#   blocks - runs of 1 to 8 bangles of the same colour, colours in 1..20
#   huge   - random from a pool of about n / 4 ids between 10^8 and 10^9
#   wide   - random from a pool of about n / 2 ids between 1 and 10^9 (most colours appear once or twice)
#   late   - long stretches of different colours followed by k + 2 bangles of one colour: the
#            colour over k is not the one at the left end, and many steps are needed to drop it
#   abba   - colours "a b b a" again and again: a left end set from the last place of a colour
#            without max() goes backwards

import random
import sys

args = sys.stdin.readline().split()
seed, n, k = int(args[0]), int(args[1]), int(args[2])
cmode = args[3] if len(args) > 3 else "few"
rng = random.Random(seed)
k = max(1, min(k, n))

if cmode == "few":
    c = [rng.randint(1, 3) for _ in range(n)]
elif cmode == "mid":
    c = [rng.randint(1, 50) for _ in range(n)]
elif cmode == "one":
    c = [7] * n
elif cmode == "blocks":
    c = []
    while len(c) < n:
        c += [rng.randint(1, 20)] * rng.randint(1, 8)
    c = c[:n]
elif cmode == "huge":
    pool = [rng.randint(10**8, 10**9) for _ in range(max(1, n // 4))]
    c = [rng.choice(pool) for _ in range(n)]
elif cmode == "wide":
    pool = [rng.randint(1, 10**9) for _ in range(max(1, n // 2))]
    c = [rng.choice(pool) for _ in range(n)]
elif cmode == "late":
    c = []
    nxt = 100
    while len(c) < n:
        m = rng.randint(20, 200)
        rep = nxt
        c += list(range(nxt + 1, nxt + m)) + [rep] * (k + 2)
        nxt += m
    c = c[:n]
elif cmode == "abba":
    c = []
    i = 1
    while len(c) < n:
        c += [i, i + 1, i + 1, i]
        i += 2
    c = c[:n]
else:
    raise SystemExit("unknown cmode " + cmode)

sys.stdout.write(f"{n} {k}\n" + " ".join(map(str, c)) + "\n")
