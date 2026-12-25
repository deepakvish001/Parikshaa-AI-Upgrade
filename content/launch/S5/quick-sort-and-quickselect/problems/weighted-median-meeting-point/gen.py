# Args: seed n xmax wmax [mode]. Prints one test: n houses, positions in 0..xmax, people in 1..wmax.
# Modes: random (default), sorted (positions rising in the input), reversed (falling),
#        samex (every house at one position), dup (only 5 different positions),
#        tie (n even: the left half of the houses holds exactly half of the people, so a whole
#             stretch of positions is optimal and the smallest one must be printed),
#        heavy (one house holds more people than all the others together),
#        extreme (half the houses at 0 and half at xmax, all with wmax people: the largest total).
# More mode: offbyone (the total is odd and one side holds floor(total / 2) people).
import random
import sys

args = sys.stdin.readline().split()
seed, n, xmax, wmax = map(int, args[:4])
mode = args[4] if len(args) > 4 else "random"
rng = random.Random(seed)

if mode == "offbyone":
    # total people is odd and the left group holds exactly floor(total / 2): not yet half
    half = n // 2
    lw = [rng.randint(1, wmax - 1) for _ in range(half)]
    rw = lw[:] + [1] * (n - 2 * half)
    if len(rw) == half:
        rw[rng.randrange(half)] += 1
    mid = xmax // 2
    houses = [(rng.randint(0, mid - 1), w) for w in lw] + [(rng.randint(mid + 1, xmax), w) for w in rw]
    rng.shuffle(houses)
    print(n)
    print("\n".join(f"{x} {w}" for x, w in houses))
    sys.exit()
if mode == "tie":
    assert n % 2 == 0 and xmax >= 3
    half = n // 2
    left_w = [rng.randint(1, wmax) for _ in range(half)]
    right_w = left_w[:]
    rng.shuffle(right_w)
    mid = xmax // 2
    houses = [(rng.randint(0, mid - 1), w) for w in left_w] + [(rng.randint(mid + 1, xmax), w) for w in right_w]
    rng.shuffle(houses)
elif mode == "extreme":
    houses = [(0 if i % 2 == 0 else xmax, wmax) for i in range(n)]
    rng.shuffle(houses)
elif mode == "samex":
    x = rng.randint(0, xmax)
    houses = [(x, rng.randint(1, wmax)) for _ in range(n)]
elif mode == "dup":
    pool = [rng.randint(0, xmax) for _ in range(5)]
    houses = [(rng.choice(pool), rng.randint(1, wmax)) for _ in range(n)]
elif mode == "heavy":
    houses = [(rng.randint(0, xmax), rng.randint(1, max(1, wmax // n))) for _ in range(n - 1)]
    rest = sum(w for _, w in houses)
    houses.append((rng.choice((0, xmax, rng.randint(0, xmax))), min(wmax, rest + rng.randint(1, wmax))))
    rng.shuffle(houses)
else:
    houses = [(rng.randint(0, xmax), rng.randint(1, wmax)) for _ in range(n)]
    if mode == "sorted":
        houses.sort()
    elif mode == "reversed":
        houses.sort(reverse=True)
print(n)
print("\n".join(f"{x} {w}" for x, w in houses))
