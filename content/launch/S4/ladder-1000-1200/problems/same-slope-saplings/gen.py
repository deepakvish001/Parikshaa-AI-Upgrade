# Args: seed n maxv mode. Prints one test: n, then the n heights a[1..n].
# Size note: the statement allows n up to 10^5 and heights up to 10^9, but 10^5 values of 11 bytes
# would pass the 900 KB test cap. So the tests with n = 10^5 keep the heights below about 3 * 10^5
# (at most 7 bytes each), and the tests with heights near 10^9 use n up to 7 * 10^4.
# Modes:
#   random  - every height uniform in 1..maxv (few pairs)
#   oneline - a[i] = i + c for 1 fixed c: every pair counts, the largest answer
#   fewkeys - a[i] = i + c with c picked from maxv small offsets: big groups of equal keys
#   down    - a[i] = c - i, heights falling 1 per place: 0 pairs, but a + i keys all match
#   mixed   - half the saplings rise on 1 slope, half fall on 1 slope (catches |gap| and a + i)
#   big     - a[i] = 10^9 - n + i - c with c from 3 offsets: heights near 10^9
import random
import sys

args = sys.stdin.readline().split()
seed, n, maxv = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "random"
rng = random.Random(seed)

if mode == "oneline":
    c = rng.randint(0, 50)
    a = [i + c for i in range(1, n + 1)]
elif mode == "fewkeys":
    offs = [rng.randint(0, 3 * maxv) for _ in range(maxv)]
    a = [i + rng.choice(offs) for i in range(1, n + 1)]
elif mode == "down":
    c = n + rng.randint(1, 50)
    a = [c - i for i in range(1, n + 1)]
elif mode == "mixed":
    c = n + rng.randint(1, 50)
    a = [i + 7 if rng.random() < 0.5 else c - i for i in range(1, n + 1)]
elif mode == "big":
    offs = [rng.randint(0, 100) for _ in range(3)]
    a = [10**9 - n + i - rng.choice(offs) for i in range(1, n + 1)]
else:
    a = [rng.randint(1, maxv) for _ in range(n)]
print(n)
print(" ".join(map(str, a)))
