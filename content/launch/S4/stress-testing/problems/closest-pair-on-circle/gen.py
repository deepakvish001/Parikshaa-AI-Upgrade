# Args: seed n L mode. Prints one test: "n L", then the n marks p[1..n] in shuffled order.
# Size note: the stated limits are n <= 2 * 10^5 and L <= 10^9, but 2 * 10^5 marks of 10 digits would
# be about 2.2 MB, far over the 900 KB input cap. So the tests with n = 2 * 10^5 use L = 1000 (short
# marks), the tests with L near 10^9 stop at 8 * 10^4 lamps, and the largest distinct-mark tests use
# 10^5 lamps on a track of 10^7 metres.
# mode:
#   rand     - every mark random in 0..L-1 (repeats happen when n is large compared with L)
#   distinct - n different random marks
#   wrap     - n different marks where the arc across the gate (last to first) is the unique
#              shortest one; it is 1 to 5 metres long
#   dup      - n - 1 different marks far apart, and 1 lamp on a mark that is already taken: answer 0
#   even     - marks 0, L/n, 2L/n, ... shifted by a random amount: every arc, the wrap included,
#              is the same length (needs n to divide L)
#   same     - every lamp on the same mark: answer 0
#   far2     - 2 lamps more than half the track apart: the way across the gate is shorter
import random
import sys

args = sys.stdin.readline().split()
seed, n, L = int(args[0]), int(args[1]), int(args[2])
mode = args[3] if len(args) > 3 else "rand"
rng = random.Random(seed)

if mode == "rand":
    p = [rng.randrange(L) for _ in range(n)]
elif mode == "distinct":
    p = rng.sample(range(L), n)
elif mode == "wrap":
    w = rng.randint(1, 5)
    first = rng.randint(0, w - 1)
    last = first - w + L
    step = (last - first) // (n - 1)
    assert step > w + 1, "track too short for wrap mode"
    inner = [first + k * step + rng.randint(0, (step - w - 1) // 2) for k in range(1, n - 1)]
    p = [first] + inner + [last]
elif mode == "dup":
    step = L // n
    assert step >= 2, "track too short for dup mode"
    p = [k * step + rng.randrange(step // 2) for k in range(n - 1)]
    p.append(rng.choice(p))
elif mode == "even":
    assert L % n == 0, "n must divide L in even mode"
    step, shift = L // n, rng.randrange(L // n)
    p = [k * step + shift for k in range(n)]
elif mode == "same":
    x = rng.randrange(L)
    p = [x] * n
elif mode == "far2":
    assert n == 2 and L >= 4
    a = rng.randrange(L // 4)
    p = [a, a + L // 2 + rng.randint(1, L // 4)]
else:
    raise SystemExit("unknown mode " + mode)

rng.shuffle(p)
sys.stdout.write(f"{n} {L}\n" + " ".join(map(str, p)) + "\n")
