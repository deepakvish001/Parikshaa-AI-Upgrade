# Args: seed n vmode. Prints one test: "n", then the n round points p[1..n].
# Size note: the stated limits are n <= 2 * 10^5 and p[i] <= 10^9, but 2 * 10^5 values of 10 digits
# would be about 2.2 MB, far over the 900 KB input cap. So the tests with n near 2 * 10^5 use short
# values (vmode small/mid), the tests where every value is different stop at about 1.3 * 10^5 rounds
# (values 1..n), and the tests with values near 10^9 stop at about 8 * 10^4 rounds.
# vmode (the points):
#   small    - random in 1..20 (short windows)
#   mid      - random in 1..1000
#   distinct - a shuffle of 1..n: no value repeats, the whole log is the best block
#   bigdist  - n different random values in 1..10^9
#   huge     - random from a pool of about n / 3 values in 10^8..10^9
#   same     - every round scores 10^9
#   trap     - a long block of small different values, a cut, then a few large different values: the
#              longest block with no repeat is not the block with the largest total
#   jumpback - values "a b b a" style: a left end moved to (last place of x) + 1 without max() goes
#              backwards over an older repeat and counts a block with a repeat
#   reset    - large different values with repeats of an old value: throwing the whole window away
#              at a repeat (instead of dropping only up to the old copy) loses the best block
#   cycle    - a shuffle of 1..n//2 played again and again: a repeat on every step with a long
#              window, so rebuilding the window from the old copy is about n^2 / 4 steps

import random
import sys

args = sys.stdin.readline().split()
seed, n = int(args[0]), int(args[1])
vmode = args[2] if len(args) > 2 else "small"
rng = random.Random(seed)
V = 10**9

if vmode == "small":
    p = [rng.randint(1, 20) for _ in range(n)]
elif vmode == "mid":
    p = [rng.randint(1, 1000) for _ in range(n)]
elif vmode == "distinct":
    p = list(range(1, n + 1))
    rng.shuffle(p)
elif vmode == "bigdist":
    p = rng.sample(range(1, V + 1), n)
elif vmode == "huge":
    pool = [rng.randint(10**8, V) for _ in range(max(1, n // 3))]
    p = [rng.choice(pool) for _ in range(n)]
elif vmode == "same":
    p = [V] * n
elif vmode == "trap":
    big = min(10, max(1, n // 4))
    long_len = max(1, n - big - 2)
    a = list(range(1, long_len + 1))
    rng.shuffle(a)
    tail = rng.sample(range(V - 10**6, V + 1), big)
    p = (a + [a[-1], a[-1]] + tail)[:n]
elif vmode == "jumpback":
    p = []
    base_v = V - n - 10
    i = 0
    while len(p) < n:
        a, b = base_v + i, base_v + i + 1
        p += [a, b, b, a]
        i += 2
    p = p[:n]
elif vmode == "reset":
    p = []
    nxt = V // 2
    while len(p) < n:
        old = rng.randint(1, 1000)
        run = [nxt + j for j in range(rng.randint(3, 40))]
        nxt += len(run)
        p += [old] + run + [old] + [nxt, nxt + 1]
        nxt += 2
    p = p[:n]
elif vmode == "cycle":
    a = list(range(1, max(2, n // 2) + 1))
    rng.shuffle(a)
    p = (a * 3)[:n]
else:
    raise SystemExit("unknown vmode " + vmode)

sys.stdout.write(f"{n}\n" + " ".join(map(str, p)) + "\n")
